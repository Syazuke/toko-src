"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../services/api.js";
import { HalamanDaftarHarga } from "../components/HalamanDaftarHarga.jsx";
import { HalamanLogin } from "../components/HalamanLogin.jsx";
import { NavigasiPengelola } from "../components/NavigasiPengelola.jsx";
import { DashboardPengelola } from "../components/DashboardPengelola.jsx";
import { HalamanKelolaProduk } from "../components/HalamanKelolaProduk.jsx";
import { HalamanKelolaKategori } from "../components/HalamanKelolaKategori.jsx";
import { HalamanKelolaKaryawan } from "../components/HalamanKelolaKaryawan.jsx";
import { ToastBanner } from "../components/ToastBanner.jsx";

const SESSION_STORAGE_KEY = "src_riska_token";

export default function HomePage() {
  const [halamanAktif, setHalamanAktif] = useState("daftar_harga");
  const [token, setToken] = useState(null);
  const [sesi, setSesi] = useState(null);

  const [produkPublik, setProdukPublik] = useState([]);
  const [kategori, setKategori] = useState([]);
  const [loadingPublik, setLoadingPublik] = useState(true);
  const [errorPublik, setErrorPublik] = useState(null);

  const [produkKelola, setProdukKelola] = useState([]);
  const [karyawan, setKaryawan] = useState([]);
  const [loadingKaryawan, setLoadingKaryawan] = useState(false);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((type, text) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), type, text });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const loadPublikData = useCallback(async () => {
    setLoadingPublik(true);
    setErrorPublik(null);
    try {
      const [prodRes, katRes] = await Promise.all([
        api.ambilDaftarHargaPublik(),
        api.ambilKategoriPublik(),
      ]);
      if (prodRes.ok) {
        setProdukPublik(prodRes.produk);
      } else {
        setErrorPublik(prodRes.pesan || "Gagal memuat daftar produk.");
      }
      if (katRes.ok) {
        setKategori(katRes.kategori);
      }
    } catch {
      setErrorPublik("Koneksi ke server terganggu. Silakan coba muat ulang.");
    } finally {
      setLoadingPublik(false);
    }
  }, []);

  const loadKelolaProduk = useCallback(async (activeToken) => {
    const res = await api.ambilDaftarProdukKelola(activeToken);
    if (res.ok) {
      setProdukKelola(res.produk);
    }
  }, []);

  const loadKaryawan = useCallback(async (activeToken) => {
    setLoadingKaryawan(true);
    try {
      const res = await api.ambilDaftarKaryawan(activeToken);
      if (res.ok) {
        setKaryawan(res.karyawan);
      }
    } finally {
      setLoadingKaryawan(false);
    }
  }, []);

  useEffect(() => {
    loadPublikData();
  }, [loadPublikData]);

  useEffect(() => {
    const savedToken = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!savedToken) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await api.verifikasiSesi(savedToken);
        if (cancelled) return;
        if (res.ok && res.pengguna) {
          setToken(savedToken);
          setSesi(res.pengguna);
          await Promise.all([
            loadKelolaProduk(savedToken),
            res.pengguna.peran === "pemilik"
              ? loadKaryawan(savedToken)
              : Promise.resolve(),
          ]);
        } else {
          window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
        }
      } catch {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [loadKelolaProduk, loadKaryawan]);

  const handleNavigate = useCallback(
    (target) => {
      if (target === "daftar_harga") {
        setHalamanAktif("daftar_harga");
        loadPublikData();
        return;
      }
      if (target === "login") {
        setHalamanAktif("login");
        return;
      }
      if (!sesi || !token) {
        setHalamanAktif("login");
        return;
      }
      if (target === "kelola_harga") {
        setHalamanAktif("kelola_produk");
        return;
      }
      if (
        sesi.peran === "karyawan" &&
        ["dashboard", "kelola_kategori", "kelola_karyawan"].includes(target)
      ) {
        setHalamanAktif("kelola_produk");
        return;
      }
      setHalamanAktif(target);
      if (target === "kelola_karyawan" && sesi.peran === "pemilik") {
        loadKaryawan(token);
      }
    },
    [sesi, token, loadPublikData, loadKaryawan],
  );

  const handleLogin = async ({ username, password }) => {
    try {
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const res = await response.json();

      if (!response.ok || !res.ok || !res.pengguna || !res.token) {
        const pesanError = res.pesan || "Username atau password tidak sesuai.";
        showToast("error", pesanError);
        return {
          ok: false,
          pesan: pesanError,
        };
      }

      window.sessionStorage.setItem(SESSION_STORAGE_KEY, res.token);
      setToken(res.token);
      setSesi(res.pengguna);

      await Promise.all([
        loadKelolaProduk(res.token),
        loadPublikData(),
        res.pengguna.peran === "pemilik"
          ? loadKaryawan(res.token)
          : Promise.resolve(),
      ]);

      setHalamanAktif(
        res.pengguna.peran === "pemilik" ? "dashboard" : "kelola_produk",
      );
      showToast(
        "success",
        `Login berhasil! Selamat datang, ${res.pengguna.username}`,
      );
      return { ok: true };
    } catch {
      const pesanKoneksi = "Gagal terhubung ke server. Coba lagi.";
      showToast("error", pesanKoneksi);
      return { ok: false, pesan: pesanKoneksi };
    }
  };

  const handleLogout = async () => {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setToken(null);
    setSesi(null);
    setProdukKelola([]);
    setKaryawan([]);
    setHalamanAktif("daftar_harga");
    showToast("success", "Berhasil keluar dari panel pengelola");
  };

  const handlePerbaruiHarga = async (idProduk, hargaBaru) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.perbaruiHarga(token, idProduk, hargaBaru);
    if (res.ok) {
      await Promise.all([loadKelolaProduk(token), loadPublikData()]);
      showToast("success", res.pesan || "Harga berhasil diperbarui");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleTambahProduk = async (payload) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.tambahProduk(token, payload);
    if (res.ok) {
      await Promise.all([loadKelolaProduk(token), loadPublikData()]);
      showToast("success", res.pesan || "Produk berhasil ditambahkan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleEditProduk = async (idProduk, payload) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    try {
      const res = await fetch(`/api/products/${idProduk}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          namaProduk: payload.namaProduk,
          idKategori: Number(payload.idKategori),
          satuan: payload.satuan,
          gambar: payload.gambar,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        return {
          ok: false,
          pesan: data.pesan || "Perubahan produk gagal disimpan",
        };
      }

      await Promise.all([loadKelolaProduk(token), loadPublikData()]);
      showToast("success", data.pesan || "Detail produk berhasil diperbarui");
      return { ok: true };
    } catch (err) {
      console.error("Gagal menghubungi endpoint edit produk:", err);
      return {
        ok: false,
        pesan: "Gagal terhubung ke server",
      };
    }
  };

  const handleNonaktifkanProduk = async (idProduk) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.nonaktifkanProduk(token, idProduk);
    if (res.ok) {
      await Promise.all([loadKelolaProduk(token), loadPublikData()]);
      showToast("success", res.pesan || "Produk dinonaktifkan");
    } else {
      showToast("error", res.pesan || "Produk gagal dinonaktifkan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleAktifkanProduk = async (idProduk) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.aktifkanProduk(token, idProduk);
    if (res.ok) {
      await Promise.all([loadKelolaProduk(token), loadPublikData()]);
      showToast("success", res.pesan || "Produk berhasil diaktifkan kembali");
    } else {
      showToast("error", res.pesan || "Produk gagal diaktifkan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleTambahKategori = async (namaKategori) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.tambahKategori(token, namaKategori);
    if (res.ok) {
      await loadPublikData();
      showToast("success", res.pesan || "Kategori berhasil disimpan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleUbahKategori = async (idKategori, namaKategori) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.ubahKategori(token, idKategori, namaKategori);
    if (res.ok) {
      await Promise.all([loadPublikData(), loadKelolaProduk(token)]);
      showToast("success", res.pesan || "Kategori berhasil disimpan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleHapusKategori = async (idKategori) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.hapusKategori(token, idKategori);
    if (res.ok) {
      await loadPublikData();
      showToast("success", res.pesan || "Kategori berhasil dihapus");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleBuatAkunKaryawan = async (email, username, password) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.buatAkunKaryawan(token, email, username, password);
    if (res.ok) {
      await loadKaryawan(token);
      showToast("success", res.pesan || "Akun karyawan berhasil dibuat");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleNonaktifkanKaryawan = async (idPengguna) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.nonaktifkanKaryawan(token, idPengguna);
    if (res.ok) {
      await loadKaryawan(token);
      showToast("success", res.pesan || "Akun karyawan berhasil dinonaktifkan");
    } else {
      showToast("error", res.pesan || "Akun karyawan gagal dinonaktifkan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const handleAktifkanKaryawan = async (idPengguna) => {
    if (!token) return { ok: false, pesan: "Sesi tidak valid" };
    const res = await api.aktifkanKaryawan(token, idPengguna);
    if (res.ok) {
      await loadKaryawan(token);
      showToast(
        "success",
        res.pesan || "Akun karyawan berhasil diaktifkan kembali",
      );
    } else {
      showToast("error", res.pesan || "Akun karyawan gagal diaktifkan");
    }
    return { ok: res.ok, pesan: res.pesan };
  };

  const renderPage = () => {
    if (halamanAktif === "daftar_harga") {
      return (
        <HalamanDaftarHarga
          produk={produkPublik}
          kategori={kategori}
          loading={loadingPublik}
          error={errorPublik}
          sesi={sesi}
          onRefresh={loadPublikData}
          onGoLogin={() => handleNavigate("login")}
          onGoPanel={() =>
            handleNavigate(
              sesi?.peran === "pemilik" ? "dashboard" : "kelola_produk",
            )
          }
        />
      );
    }

    if (halamanAktif === "login" || !sesi || !token) {
      return (
        <HalamanLogin
          onLogin={handleLogin}
          onBack={() => handleNavigate("daftar_harga")}
        />
      );
    }

    return (
      <NavigasiPengelola
        sesi={sesi}
        halamanAktif={halamanAktif}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      >
        {halamanAktif === "dashboard" && sesi.peran === "pemilik" && (
          <DashboardPengelola
            sesi={sesi}
            produk={produkKelola}
            kategori={kategori}
            onNavigate={handleNavigate}
          />
        )}

        {halamanAktif === "kelola_produk" && (
          <HalamanKelolaProduk
            sesi={sesi}
            produk={produkKelola}
            kategori={kategori}
            onTambahProduk={handleTambahProduk}
            onEditProduk={handleEditProduk}
            onPerbaruiHarga={handlePerbaruiHarga}
            onNonaktifkanProduk={handleNonaktifkanProduk}
            onAktifkanProduk={handleAktifkanProduk}
          />
        )}

        {halamanAktif === "kelola_kategori" && sesi.peran === "pemilik" && (
          <HalamanKelolaKategori
            kategori={kategori}
            onTambahKategori={handleTambahKategori}
            onUbahKategori={handleUbahKategori}
            onHapusKategori={handleHapusKategori}
          />
        )}

        {halamanAktif === "kelola_karyawan" && sesi.peran === "pemilik" && (
          <HalamanKelolaKaryawan
            karyawan={karyawan}
            loading={loadingKaryawan}
            onBuatAkun={handleBuatAkunKaryawan}
            onNonaktifkanAkun={handleNonaktifkanKaryawan}
            onAktifkanAkun={handleAktifkanKaryawan}
          />
        )}
      </NavigasiPengelola>
    );
  };

  return (
    <>
      {renderPage()}
      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
