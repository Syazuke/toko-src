"use client";

import React, { useMemo } from "react";
import {
  Package,
  FolderTree,
  Users,
  Store,
  ArrowRight,
  Plus,
} from "lucide-react";

function isSameLocalDate(dateA, dateB) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  );
}

export function DashboardPengelola({
  sesi,
  produk = [],
  kategori = [],
  onNavigate,
}) {
  const isPemilik = sesi?.peran === "pemilik";

  const stats = useMemo(() => {
    const today = new Date();
    const totalProduk = produk.length;
    const produkAktif = produk.filter((p) => p.statusAktif).length;
    const produkNonaktif = totalProduk - produkAktif;
    const hargaDiubahHariIni = produk.filter((p) => {
      if (!p.diperbaruiPada) return false;
      const updatedDate = new Date(p.diperbaruiPada);
      if (Number.isNaN(updatedDate.getTime())) return false;
      return isSameLocalDate(updatedDate, today);
    }).length;

    return {
      totalProduk,
      produkAktif,
      produkNonaktif,
      hargaDiubahHariIni,
    };
  }, [produk]);

  const kategoriStats = useMemo(() => {
    const countMap = new Map();
    for (const p of produk) {
      const id = Number(p.idKategori);
      countMap.set(id, (countMap.get(id) || 0) + 1);
    }

    const items = kategori.map((kat) => {
      const id = Number(kat.idKategori);
      return {
        idKategori: id,
        namaKategori: kat.namaKategori,
        jumlah: countMap.get(id) || 0,
      };
    });

    const knownIds = new Set(items.map((item) => item.idKategori));
    for (const p of produk) {
      const id = Number(p.idKategori);
      if (!knownIds.has(id)) {
        knownIds.add(id);
        items.push({
          idKategori: id,
          namaKategori: p.namaKategori || "Lainnya",
          jumlah: countMap.get(id) || 0,
        });
      }
    }

    items.sort(
      (a, b) =>
        b.jumlah - a.jumlah ||
        a.namaKategori.localeCompare(b.namaKategori, "id"),
    );

    return items;
  }, [produk, kategori]);

  return (
    <div className="space-y-5 sm:space-y-6">
      <section
        aria-label="Ringkasan statistik produk"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
      >
        <div className="bg-[#C40000] text-white rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between min-h-[116px] sm:min-h-[128px]">
          <p className="text-sm font-medium text-white/95">Total Produk</p>
          <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums mt-3">
            {stats.totalProduk}
          </p>
        </div>

        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[116px] sm:min-h-[128px]">
          <p className="text-sm font-medium text-neutral-600">Produk Aktif</p>
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-900 tabular-nums mt-3">
            {stats.produkAktif}
          </p>
        </div>

        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[116px] sm:min-h-[128px]">
          <p className="text-sm font-medium text-neutral-600">
            Produk Nonaktif
          </p>
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-900 tabular-nums mt-3">
            {stats.produkNonaktif}
          </p>
        </div>

        <div className="bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[116px] sm:min-h-[128px]">
          <p className="text-sm font-medium text-neutral-600">
            Harga Diubah Hari Ini
          </p>
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-neutral-900 tabular-nums mt-3">
            {stats.hargaDiubahHariIni}
          </p>
        </div>
      </section>

      <section
        aria-label="Aksi cepat pengelolaan"
        className="bg-white border border-neutral-200/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6"
      >
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-neutral-900 tracking-tight">
            Harga berubah hari ini?
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-1">
            Perbarui harga jual atau tambahkan produk baru ke katalog toko.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("kelola_produk")}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-[#C40000] hover:bg-[#A30000] active:scale-[0.99] text-white font-display font-bold text-sm sm:text-base transition-all shadow-xs"
          >
            Edit Harga Sekarang
          </button>

          {isPemilik && (
            <button
              type="button"
              onClick={() => onNavigate("kelola_produk")}
              className="min-h-[48px] px-5 py-3 rounded-xl bg-white border border-[#C40000] text-[#C40000] hover:bg-red-50 active:scale-[0.99] font-display font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>Tambah Produk</span>
            </button>
          )}
        </div>
      </section>

      {/* Kartu Produk per Kategori (di bawah section Edit Harga Sekarang) */}
      <section
        aria-label="Distribusi produk per kategori"
        className="bg-white border border-neutral-200/80 rounded-2xl p-5 sm:p-6 shadow-xs"
      >
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-neutral-900 tracking-tight">
            Produk per Kategori
          </h2>
          <span className="text-sm font-medium text-neutral-500 tabular-nums shrink-0">
            {stats.totalProduk} produk
          </span>
        </div>

        {kategoriStats.length === 0 ? (
          <p className="text-sm text-neutral-500 py-2">
            Belum ada kategori produk yang tersedia.
          </p>
        ) : (
          <div className="space-y-4">
            {kategoriStats.map((item) => {
              const persentase =
                stats.totalProduk > 0
                  ? Math.round((item.jumlah / stats.totalProduk) * 100)
                  : 0;

              return (
                <div key={item.idKategori} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm sm:text-base">
                    <span className="font-medium text-neutral-900 truncate">
                      {item.namaKategori}
                    </span>
                    <span className="font-semibold text-neutral-900 tabular-nums shrink-0">
                      {item.jumlah}
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label={`${item.namaKategori}: ${item.jumlah} dari ${stats.totalProduk} produk`}
                    aria-valuenow={item.jumlah}
                    aria-valuemin={0}
                    aria-valuemax={stats.totalProduk}
                    className="w-full h-2.5 bg-neutral-200 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#C40000] rounded-full transition-all duration-300"
                      style={{ width: `${persentase}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section aria-label="Menu pengelolaan lainnya" className="pt-1">
        <h2 className="font-display text-base sm:text-lg font-bold text-neutral-900 mb-3">
          Menu Pengelolaan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate("kelola_produk")}
            className="text-left bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 hover:border-[#C40000] transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#C40000] flex items-center justify-center shrink-0">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-neutral-900">
                  Kelola Produk & Harga
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500">
                  {isPemilik
                    ? "Tambah produk, ubah harga, atau atur status"
                    : "Perbarui harga jual produk toko"}
                </p>
              </div>
            </div>
            <ArrowRight
              className="w-4 h-4 text-neutral-400 shrink-0"
              aria-hidden="true"
            />
          </button>

          {isPemilik && (
            <>
              <button
                type="button"
                onClick={() => onNavigate("kelola_kategori")}
                className="text-left bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 hover:border-[#C40000] transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                    <FolderTree className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-neutral-900">
                      Kelola Kategori
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500">
                      Atur kelompok kategori barang ({kategori.length} kategori)
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-neutral-400 shrink-0"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("kelola_karyawan")}
                className="text-left bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 hover:border-[#C40000] transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-base text-neutral-900">
                      Kelola Karyawan
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500">
                      Kelola akses akun pengelola
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-neutral-400 shrink-0"
                  aria-hidden="true"
                />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => onNavigate("daftar_harga")}
            className="text-left bg-white border border-neutral-200/80 rounded-2xl p-4 sm:p-5 hover:border-neutral-400 transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                <Store className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm sm:text-base text-neutral-900">
                  Daftar Harga Pembeli
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500">
                  Lihat tampilan katalog publik
                </p>
              </div>
            </div>
            <ArrowRight
              className="w-4 h-4 text-neutral-400 shrink-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>
    </div>
  );
}
