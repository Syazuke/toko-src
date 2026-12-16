"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Tag,
  Package,
  FolderTree,
  Users,
  LogOut,
  Store,
} from "lucide-react";
import { SrcLogo } from "./SrcLogo.jsx";

export function NavigasiPengelola({
  sesi,
  halamanAktif,
  onNavigate,
  onLogout,
  children,
}) {
  const [confirmLogout, setConfirmLogout] = useState(false);
  const isPemilik = sesi.peran === "pemilik";

  const navItems = isPemilik
    ? [
        {
          id: "dashboard",
          label: "Dashboard",
          shortLabel: "Dashboard",
          icon: LayoutDashboard,
        },
        {
          id: "kelola_produk",
          label: "Kelola Produk",
          shortLabel: "Produk",
          icon: Package,
        },
        {
          id: "kelola_kategori",
          label: "Kelola Kategori",
          shortLabel: "Kategori",
          icon: FolderTree,
        },
        {
          id: "kelola_karyawan",
          label: "Kelola Karyawan",
          shortLabel: "Karyawan",
          icon: Users,
        },
      ]
    : [
        {
          id: "kelola_produk",
          label: "Kelola Harga",
          shortLabel: "Kelola Harga",
          icon: Tag,
        },
      ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() =>
              onNavigate(isPemilik ? "dashboard" : "kelola_produk")
            }
            className="text-left focus-visible:outline-none"
          >
            <SrcLogo variant="compact" />
          </button>

          <nav
            aria-label="Navigasi pengelolaan"
            className="hidden md:flex items-center gap-7 text-base font-medium"
          >
            {navItems.map((item) => {
              const active = halamanAktif === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "border-[#C8102E] text-[#C8102E] font-bold"
                      : "border-transparent text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate("daftar_harga")}
              className="py-2 border-b-2 border-transparent text-neutral-600 hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
            >
              <Store className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Daftar Harga</span>
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("daftar_harga")}
              aria-label="Lihat Daftar Harga Pembeli"
              className="md:hidden min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-neutral-700 border border-neutral-200 hover:bg-neutral-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Store className="w-4 h-4" aria-hidden="true" />
              <span>Toko</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmLogout(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-28 md:py-8">
        {children}
      </main>

      <nav
        aria-label="Navigasi bawah pengelola"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-neutral-200"
      >
        <div
          className={`grid h-[72px] items-center ${isPemilik ? "grid-cols-4" : "grid-cols-2"}`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = halamanAktif === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`h-full flex flex-col items-center justify-center gap-1 px-1 transition-colors ${
                  active
                    ? "text-[#C8102E]"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-tight truncate max-w-full">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
          {!isPemilik && (
            <button
              type="button"
              onClick={() => onNavigate("daftar_harga")}
              className="h-full flex flex-col items-center justify-center gap-1 px-1 text-neutral-500 hover:text-neutral-800 transition-colors"
            >
              <Store className="w-6 h-6" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-tight">
                Daftar Harga
              </span>
            </button>
          )}
        </div>
      </nav>

      {confirmLogout && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-dialog-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200">
            <h2
              id="logout-dialog-title"
              className="font-display text-lg font-bold text-neutral-900"
            >
              Keluar dari panel pengelola?
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5">
              Anda masuk sebagai{" "}
              <span className="font-semibold text-neutral-900">
                {sesi.username}
              </span>{" "}
              ({sesi.peran === "pemilik" ? "Pemilik Toko" : "Karyawan"}). Untuk
              mengubah harga lagi, Anda perlu masuk kembali.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button
                type="button"
                onClick={() => setConfirmLogout(false)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmLogout(false);
                  onLogout();
                }}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C8102E] text-white font-semibold text-sm hover:bg-[#A50D26] transition-colors"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
