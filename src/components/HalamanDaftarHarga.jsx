"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  X,
  LogIn,
  LayoutDashboard,
  RefreshCw,
  Package,
  SlidersHorizontal,
} from "lucide-react";
import { formatRupiah } from "../utils/format.js";
import { SrcLogo } from "./SrcLogo.jsx";

const DEFAULT_FILTER = {
  sortBy: "urutan_tambah",
  minHarga: "",
  maxHarga: "",
};

export function HalamanDaftarHarga({
  produk = [],
  kategori = [],
  loading,
  error,
  sesi,
  onRefresh,
  onGoLogin,
  onGoPanel,
}) {
  const [keyword, setKeyword] = useState("");
  const [selectedKategoriId, setSelectedKategoriId] = useState(0);

  const [appliedFilter, setAppliedFilter] = useState(DEFAULT_FILTER);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [draftFilter, setDraftFilter] = useState(DEFAULT_FILTER);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilter.sortBy !== "urutan_tambah") count += 1;
    if (appliedFilter.minHarga !== "" && Number(appliedFilter.minHarga) > 0)
      count += 1;
    if (appliedFilter.maxHarga !== "" && Number(appliedFilter.maxHarga) > 0)
      count += 1;
    return count;
  }, [appliedFilter]);

  const filteredProduk = useMemo(() => {
    const clean = keyword.trim().toLowerCase();
    const minVal =
      appliedFilter.minHarga !== "" &&
      Number.isFinite(Number(appliedFilter.minHarga))
        ? Number(appliedFilter.minHarga)
        : 0;
    const maxVal =
      appliedFilter.maxHarga !== "" &&
      Number.isFinite(Number(appliedFilter.maxHarga))
        ? Number(appliedFilter.maxHarga)
        : 0;

    const result = produk.filter((item) => {
      const matchKat =
        selectedKategoriId === 0 || item.idKategori === selectedKategoriId;
      const matchSearch =
        !clean || item.namaProduk.toLowerCase().includes(clean);

      const numericHarga = Number(item.harga) || 0;
      const matchMin = minVal > 0 ? numericHarga >= minVal : true;
      const matchMax = maxVal > 0 ? numericHarga <= maxVal : true;

      return matchKat && matchSearch && matchMin && matchMax;
    });

    const sorted = [...result];
    switch (appliedFilter.sortBy) {
      case "nama_asc":
        sorted.sort((a, b) => a.namaProduk.localeCompare(b.namaProduk, "id"));
        break;
      case "nama_desc":
        sorted.sort((a, b) => b.namaProduk.localeCompare(a.namaProduk, "id"));
        break;
      case "harga_asc":
        sorted.sort((a, b) => Number(a.harga) - Number(b.harga));
        break;
      case "harga_desc":
        sorted.sort((a, b) => Number(b.harga) - Number(a.harga));
        break;
      case "urutan_tambah":
      default:
        sorted.sort((a, b) => Number(a.idProduk) - Number(b.idProduk));
        break;
    }

    return sorted;
  }, [produk, keyword, selectedKategoriId, appliedFilter]);

  const openFilterModal = () => {
    setDraftFilter({ ...appliedFilter });
    setShowFilterModal(true);
  };

  const handleApplyFilter = () => {
    setAppliedFilter({ ...draftFilter });
    setShowFilterModal(false);
  };

  const handleResetDraftFilter = () => {
    setDraftFilter({ ...DEFAULT_FILTER });
  };

  const handleSelectPricePreset = (presetMin, presetMax) => {
    const isSamePreset =
      String(draftFilter.minHarga) === String(presetMin) &&
      String(draftFilter.maxHarga) === String(presetMax);

    if (isSamePreset) {
      setDraftFilter((prev) => ({ ...prev, minHarga: "", maxHarga: "" }));
    } else {
      setDraftFilter((prev) => ({
        ...prev,
        minHarga: presetMin,
        maxHarga: presetMax,
      }));
    }
  };

  const hasSearch = keyword.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <SrcLogo variant="compact" />

          {sesi && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onGoPanel}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#C40000] text-white text-sm font-semibold hover:bg-[#A30000] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                <span>Panel Pengelola</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        {/* Header Judul */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C40000] mb-1">
              Cikunir · Singaparna · Tasikmalaya
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
              Daftar Harga Produk
            </h1>
            <p className="text-sm text-neutral-600 mt-0.5">
              Periksa harga produk terbaru Toko SRC Riska langsung dari ponsel
              sebelum menuju kasir.
            </p>
          </div>
          <div className="text-xs text-neutral-500 tabular-nums shrink-0">
            {filteredProduk.length} produk ditampilkan
          </div>
        </div>

        {/* Bar Pencarian + Tombol Sliders Filter + Pill Kategori */}
        <div className="space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Cari nama produk..."
                aria-label="Cari nama produk"
                className="w-full h-[50px] pl-4 pr-12 bg-white border border-neutral-200 rounded-2xl text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C40000]/20 focus:border-[#C40000]"
              />
              {hasSearch ? (
                <button
                  type="button"
                  onClick={() => setKeyword("")}
                  aria-label="Hapus pencarian"
                  className="w-9 h-9 flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 rounded-xl text-neutral-400 hover:text-neutral-700"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <Search
                  className="w-5 h-5 text-neutral-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </div>

            <button
              type="button"
              onClick={openFilterModal}
              aria-label="Filter dan urutan"
              className={`relative w-[50px] h-[50px] rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                activeFilterCount > 0
                  ? "bg-red-50 text-[#C40000] border border-red-200"
                  : "text-neutral-600 hover:bg-neutral-200/60"
              }`}
            >
              <SlidersHorizontal
                className="w-6 h-6 stroke-[1.75]"
                aria-hidden="true"
              />
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#C40000] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Pill Kategori Horizontal */}
          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedKategoriId === 0}
              onClick={() => setSelectedKategoriId(0)}
              className={`min-h-[44px] px-6 py-2 rounded-full text-sm sm:text-base font-bold whitespace-nowrap shrink-0 transition-colors ${
                selectedKategoriId === 0
                  ? "bg-[#C40000] text-white shadow-xs"
                  : "bg-white text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Semua
            </button>
            {kategori.map((kat) => {
              const isSelected = selectedKategoriId === kat.idKategori;
              return (
                <button
                  key={kat.idKategori}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedKategoriId(kat.idKategori)}
                  className={`min-h-[44px] px-6 py-2 rounded-full text-sm sm:text-base font-bold whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? "bg-[#C40000] text-white shadow-xs"
                      : "bg-white text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {kat.namaKategori}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Daftar Kartu Produk */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border border-neutral-200 rounded-2xl p-5 h-72 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center max-w-md mx-auto">
            <p className="text-base font-semibold text-neutral-900 mb-1">
              Daftar produk gagal dimuat
            </p>
            <p className="text-sm text-neutral-600 mb-5">{error}</p>
            <button
              type="button"
              onClick={onRefresh}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C40000] text-white text-sm font-semibold hover:bg-[#A30000] transition-colors inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Muat Ulang</span>
            </button>
          </div>
        ) : produk.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center max-w-md mx-auto">
            <p className="text-base font-semibold text-neutral-900">
              Belum ada produk yang dapat ditampilkan
            </p>
            <p className="text-sm text-neutral-500 mt-1">
              Pengelola belum menambahkan produk ke daftar harga.
            </p>
          </div>
        ) : filteredProduk.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center">
            <p className="text-base font-semibold text-neutral-900">
              Tidak ada produk yang cocok
            </p>
            <p className="text-sm text-neutral-500 mt-1">
              Ubah filter, kategori, atau kata kunci pencarian.
            </p>
            {(activeFilterCount > 0 ||
              hasSearch ||
              selectedKategoriId !== 0) && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setAppliedFilter({ ...DEFAULT_FILTER })}
                    className="px-4 py-2 rounded-xl bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    Atur Ulang Filter
                  </button>
                )}
                {hasSearch && (
                  <button
                    type="button"
                    onClick={() => setKeyword("")}
                    className="px-4 py-2 rounded-xl border border-neutral-200 bg-white text-neutral-700 text-sm font-semibold hover:bg-neutral-50 transition-colors"
                  >
                    Hapus Pencarian
                  </button>
                )}
                {selectedKategoriId !== 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedKategoriId(0)}
                    className="px-4 py-2 rounded-xl border border-neutral-200 bg-white text-neutral-700 text-sm font-semibold hover:bg-neutral-50 transition-colors"
                  >
                    Semua Kategori
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {filteredProduk.map((item) => (
              <article
                key={item.idProduk}
                className="bg-white border border-neutral-200 hover:border-neutral-300 rounded-2xl flex flex-col justify-between transition-colors"
              >
                {/* Foto Produk */}
                <div className="aspect-[16/10] w-full bg-neutral-100 border-b border-neutral-100 rounded-t-2xl overflow-hidden flex items-center justify-center">
                  {item.gambar ? (
                    <img
                      src={item.gambar}
                      alt={item.namaProduk}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-neutral-400 gap-1">
                      <Package
                        className="w-8 h-8 stroke-[1.5]"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-medium">
                        Belum ada foto
                      </span>
                    </div>
                  )}
                </div>

                {/* Info Produk & Kotak Harga */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-neutral-900 leading-snug">
                      {item.namaProduk}
                    </h2>
                    <p className="text-xs font-medium text-neutral-500 mt-0.5">
                      {item.namaKategori} · per {item.satuan || "pcs"}
                    </p>
                  </div>

                  {/* Kotak Harga Abu-abu Lembut */}
                  <div className="mt-3.5 p-3.5 rounded-2xl bg-neutral-100/90">
                    <p className="text-xs font-medium text-neutral-500">
                      Harga Jual
                    </p>
                    <p className="font-display text-2xl font-extrabold text-neutral-900 tabular-nums mt-0.5">
                      {formatRupiah(item.harga)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* Modal Filter dan Urutan (Tanpa Filter Status Produk) */}
      {showFilterModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-filter-daftar-harga-title"
          onClick={() => setShowFilterModal(false)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl border border-neutral-200 max-h-[92vh] overflow-y-auto"
          >
            <div className="w-10 h-1 bg-neutral-300 rounded-full mx-auto mb-4 sm:hidden" />

            <div className="flex items-center justify-between gap-3 mb-5">
              <h2
                id="modal-filter-daftar-harga-title"
                className="font-display text-xl font-extrabold text-neutral-900"
              >
                Filter dan urutan
              </h2>
              <button
                type="button"
                onClick={() => setShowFilterModal(false)}
                aria-label="Tutup filter dan urutan"
                className="w-9 h-9 rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  URUTKAN
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "urutan_tambah", label: "Urutan tambah" },
                    { id: "nama_asc", label: "Nama A-Z" },
                    { id: "nama_desc", label: "Nama Z-A" },
                    { id: "harga_asc", label: "Harga termurah" },
                    { id: "harga_desc", label: "Harga termahal" },
                  ].map((opt) => {
                    const active = draftFilter.sortBy === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setDraftFilter((prev) => ({
                            ...prev,
                            sortBy: opt.id,
                          }))
                        }
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                          active
                            ? "bg-red-50 border-[#C40000] text-[#C40000] font-semibold"
                            : "bg-white border-neutral-200 text-neutral-800 hover:bg-neutral-50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  RENTANG HARGA
                </p>

                <div className="flex items-center gap-2.5">
                  <div className="flex-1">
                    <label
                      htmlFor="filter-publik-min-harga"
                      className="block text-xs font-medium text-neutral-500 mb-1.5"
                    >
                      Minimum
                    </label>
                    <div className="flex items-center h-11 px-3 rounded-xl border border-neutral-200 bg-white focus-within:border-[#C40000] focus-within:ring-2 focus-within:ring-[#C40000]/15">
                      <span className="text-sm font-medium text-neutral-400 pr-2.5 border-r border-neutral-200">
                        Rp
                      </span>
                      <input
                        id="filter-publik-min-harga"
                        type="text"
                        inputMode="numeric"
                        value={draftFilter.minHarga}
                        onChange={(e) =>
                          setDraftFilter((prev) => ({
                            ...prev,
                            minHarga: e.target.value.replace(/\D/g, ""),
                          }))
                        }
                        placeholder="0"
                        className="w-full pl-2.5 text-sm font-semibold text-neutral-900 placeholder:text-neutral-400 tabular-nums focus:outline-none"
                      />
                    </div>
                  </div>

                  <span className="text-neutral-400 font-medium pt-6">–</span>

                  <div className="flex-1">
                    <label
                      htmlFor="filter-publik-max-harga"
                      className="block text-xs font-medium text-neutral-500 mb-1.5"
                    >
                      Maksimum
                    </label>
                    <div className="flex items-center h-11 px-3 rounded-xl border border-neutral-200 bg-white focus-within:border-[#C40000] focus-within:ring-2 focus-within:ring-[#C40000]/15">
                      <span className="text-sm font-medium text-neutral-400 pr-2.5 border-r border-neutral-200">
                        Rp
                      </span>
                      <input
                        id="filter-publik-max-harga"
                        type="text"
                        inputMode="numeric"
                        value={draftFilter.maxHarga}
                        onChange={(e) =>
                          setDraftFilter((prev) => ({
                            ...prev,
                            maxHarga: e.target.value.replace(/\D/g, ""),
                          }))
                        }
                        placeholder="0"
                        className="w-full pl-2.5 text-sm font-semibold text-neutral-900 placeholder:text-neutral-400 tabular-nums focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    { label: "Di bawah Rp5.000", min: "", max: "5000" },
                    { label: "Rp5.000 - Rp20.000", min: "5000", max: "20000" },
                    { label: "Di atas Rp20.000", min: "20000", max: "" },
                  ].map((preset) => {
                    const active =
                      String(draftFilter.minHarga) === preset.min &&
                      String(draftFilter.maxHarga) === preset.max;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          handleSelectPricePreset(preset.min, preset.max)
                        }
                        className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                          active
                            ? "bg-red-50 border-[#C40000] text-[#C40000] font-semibold"
                            : "bg-white border-neutral-200 text-neutral-800 hover:bg-neutral-50"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-7 pt-2">
              <button
                type="button"
                onClick={handleResetDraftFilter}
                className="px-4 py-3 text-sm sm:text-base font-semibold text-neutral-600 hover:text-neutral-900 transition-colors shrink-0"
              >
                Atur ulang
              </button>
              <button
                type="button"
                onClick={handleApplyFilter}
                className="flex-1 min-h-[48px] px-6 py-3 rounded-2xl bg-[#C40000] hover:bg-[#A30000] text-white font-display font-bold text-base transition-colors"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-neutral-200 bg-white py-5 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>
            Toko Kelontong SRC Riska · Cikunir, Singaparna, Kab. Tasikmalaya
          </span>
          <span>Harga dapat berubah sewaktu-waktu sesuai pembaruan toko.</span>
        </div>
      </footer>
    </div>
  );
}
