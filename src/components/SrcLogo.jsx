"use client";

import React from "react";

export function SrcLogo({ variant = "compact", className = "" }) {
  const isLarge = variant === "full" || variant === "login";

  if (isLarge) {
    return (
      <div
        className={`inline-flex flex-col items-center select-none ${className}`}
      >
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D90429] to-[#9E001C] shadow-md shadow-red-900/20 border border-red-400/20">
          <span className="font-display font-black text-white text-xl tracking-tight">
            SRC
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow-xs"
          />
        </div>

        <div className="mt-3 text-center">
          <div className="font-display text-2xl font-extrabold tracking-tight text-neutral-900 leading-none">
            SRC <span className="text-[#C40000]">RISKA</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mt-1">
            Panel Harga Toko
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-3 sm:gap-3.5 select-none group ${className}`}
    >
      {/* Badge Ikon SRC */}
      <div className="relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#D90429] to-[#9E001C] shadow-sm shadow-red-900/20 border border-red-400/20 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
        <span className="font-display font-black text-white text-sm sm:text-base tracking-tight">
          SRC
        </span>
      </div>

      {/* Tipografi Nama Toko */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-neutral-900">
            SRC <span className="text-[#C40000]">RISKA</span>
          </span>
        </div>
        <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-neutral-500 mt-1">
          Daftar Harga Toko
        </span>
      </div>
    </div>
  );
}
