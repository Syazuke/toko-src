"use client";

import React, { useState } from "react";
import { Eye, EyeOff, AlertCircle, Lock, User } from "lucide-react";
import { SrcLogo } from "./SrcLogo.jsx";

export function HalamanLogin({ onLogin, onBack, onShowToast }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!username.trim()) {
      const pesan = "Username wajib diisi.";
      setError(pesan);
      onShowToast?.("error", pesan);
      return;
    }
    if (!password.trim()) {
      const pesan = "Password wajib diisi.";
      setError(pesan);
      onShowToast?.("error", pesan);
      return;
    }

    setSubmitting(true);
    try {
      const res = await onLogin({
        username: username.trim(),
        password,
      });
      if (!res?.ok) {
        setError(res?.pesan || "Username atau password salah.");
      }
    } catch {
      setError("Gagal terhubung ke server. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#EFEFF1] flex items-center justify-center p-3 sm:p-6">
      {/* Kontainer Utama Kartu Split 2 Kolom seperti Referensi */}
      <div className="relative w-full max-w-5xl bg-white rounded-[28px] sm:rounded-[32px] shadow-2xl shadow-neutral-900/10 border border-neutral-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        {/* Aksen Kurva Organik Pojok Kiri Atas */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 220"
          className="pointer-events-none absolute -top-2 -left-2 w-44 sm:w-56 h-auto z-0"
        >
          <path
            d="M0,0 L245,0 C220,75 165,115 95,140 C45,158 20,185 0,215 Z"
            fill="#C40000"
          />
          <path
            d="M0,0 L195,0 C175,55 130,88 72,110 C35,124 15,148 0,175 Z"
            fill="#A30000"
            opacity="0.45"
          />
        </svg>

        {/* Aksen Kurva Organik Pojok Kanan Bawah */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 220"
          className="pointer-events-none absolute -bottom-2 -right-2 w-48 sm:w-64 h-auto z-0"
        >
          <path
            d="M280,220 L25,220 C55,150 115,115 185,92 C230,77 258,48 280,10 Z"
            fill="#C40000"
          />
          <path
            d="M280,220 L85,220 C110,168 158,140 212,120 C246,107 265,85 280,55 Z"
            fill="#FBBF24"
            opacity="0.9"
          />
        </svg>

        {/* KOLOM KIRI: Brand Header + Form Login */}
        <div className="relative z-10 lg:col-span-6 flex flex-col justify-between px-6 sm:px-12 pt-8 pb-8 sm:py-10">
          {/* Baris Atas: Nama Brand di atas kurva merah */}
          <div className="flex items-center justify-between">
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white drop-shadow-xs">
              SRC Riska
            </span>
          </div>

          {/* Form Login di Tengah */}
          <div className="w-full max-w-sm mx-auto my-auto pt-12 pb-6 lg:py-8">
            <div className="text-center mb-7">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                Masuk Pengelola
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1.5">
                Silakan masukkan username dan password akun toko.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs sm:text-sm text-[#991B1B] font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              autoComplete="off"
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="login-username"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-username"
                    type="text"
                    autoComplete="off"
                    autoFocus
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Masukkan username"
                    className="w-full h-12 pl-10 pr-4 rounded-xl bg-neutral-50/70 border border-neutral-300 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#C40000]/20 focus:border-[#C40000] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full h-12 pl-10 pr-11 rounded-xl bg-neutral-50/70 border border-neutral-300 text-sm sm:text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#C40000]/20 focus:border-[#C40000] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan password"
                        : "Tampilkan password"
                    }
                    className="w-9 h-9 flex items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-700 absolute right-1.5 top-1/2 -translate-y-1/2 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl bg-[#C40000] hover:bg-[#A30000] active:scale-[0.99] disabled:opacity-60 text-white font-display font-bold text-sm sm:text-base shadow-md shadow-red-900/15 transition-all"
                >
                  {submitting ? "Memproses..." : "Masuk"}
                </button>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-neutral-200/80 text-center">
              <p className="text-xs text-neutral-500">
                Khusus Pemilik Toko & Karyawan ·{" "}
                {onBack ? (
                  <button
                    type="button"
                    onClick={onBack}
                    className="font-semibold text-[#C40000] hover:underline"
                  >
                    Lihat Daftar Harga
                  </button>
                ) : (
                  <span className="font-semibold text-neutral-700">
                    SRC Riska
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="hidden lg:block text-[11px] text-neutral-400">
            Cikunir · Singaparna · Tasikmalaya
          </div>
        </div>

        {/* KOLOM KANAN: Area Visual & Logo SRC Besar */}
        <div className="relative z-10 lg:col-span-6 bg-gradient-to-br from-[#FFF8F8] via-[#F9FAFB] to-[#FEF2F2] border-t lg:border-t-0 lg:border-l border-neutral-200/70 flex flex-col items-center justify-center p-8 sm:p-12 overflow-hidden">
          {/* Ornamen Lingkaran Halus di Belakang Logo */}
          <div
            aria-hidden="true"
            className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-red-500/[0.06] blur-xl"
          />
          <div
            aria-hidden="true"
            className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-red-200/60"
          />
          <div
            aria-hidden="true"
            className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-dashed border-amber-300/70"
          />

          {/* Kartu Tampilan Utama Logo SRC */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-xs">
            <div className="p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-xs shadow-xl shadow-red-950/5 border border-neutral-200/80">
              <SrcLogo variant="full" />
            </div>

            <h2 className="font-display text-lg sm:text-xl font-extrabold text-neutral-900 mt-6">
              Sistem Panel Harga Toko
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
              Kelola katalog produk, kategori barang, dan pembaruan harga jual
              Toko Kelontong SRC Riska secara real-time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
