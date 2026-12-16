"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Plus,
  Search,
  X,
  EyeOff,
  RotateCcw,
  AlertCircle,
  ImagePlus,
  Trash2,
  Package,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Move,
  MoreVertical,
  Pencil,
  SlidersHorizontal,
} from "lucide-react";
import { formatRupiah, formatTanggalSingkat } from "../utils/format.js";

const DAFTAR_SATUAN = [
  { value: "pcs", label: "pcs" },
  { value: "kg", label: "kg" },
  { value: "gram", label: "gram" },
  { value: "ons", label: "ons" },
  { value: "liter", label: "liter" },
  { value: "ml", label: "ml" },
  { value: "bungkus", label: "bungkus" },
  { value: "pack", label: "pack" },
  { value: "renceng", label: "renceng" },
  { value: "dus", label: "dus" },
  { value: "ikat", label: "ikat" },
  { value: "botol", label: "botol" },
  { value: "kaleng", label: "kaleng" },
  { value: "karung", label: "karung" },
];

const CROP_WIDTH = 640;
const CROP_HEIGHT = 400;

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Gambar gagal dimuat."));
    img.src = src;
  });
}

async function renderCroppedImage({
  src,
  zoom = 1,
  offsetX = 0,
  offsetY = 0,
  rotation = 0,
  previewWidth = 360,
  previewHeight = 225,
  quality = 0.82,
}) {
  const img = await loadImageElement(src);
  const canvas = document.createElement("canvas");
  canvas.width = CROP_WIDTH;
  canvas.height = CROP_HEIGHT;

  const ctx = canvas.getContext("2d");
  if (!ctx) return src;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, CROP_WIDTH, CROP_HEIGHT);

  const rad = (rotation * Math.PI) / 180;
  const isRotated90 = Math.abs(rotation % 180) === 90;
  const effectiveW = isRotated90 ? img.height : img.width;
  const effectiveH = isRotated90 ? img.width : img.height;

  const baseScale = Math.min(CROP_WIDTH / effectiveW, CROP_HEIGHT / effectiveH);
  const ratioToCanvas = previewWidth > 0 ? CROP_WIDTH / previewWidth : 1;

  ctx.save();
  ctx.translate(
    CROP_WIDTH / 2 + offsetX * ratioToCanvas,
    CROP_HEIGHT / 2 + offsetY * ratioToCanvas,
  );
  ctx.rotate(rad);
  ctx.scale(baseScale * zoom, baseScale * zoom);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  ctx.restore();

  return canvas.toDataURL("image/jpeg", quality);
}

const DEFAULT_FILTER = {
  sortBy: "urutan_tambah",
  minHarga: "",
  maxHarga: "",
  statusProduk: "semua",
};

export function HalamanKelolaProduk({
  sesi,
  produk = [],
  kategori = [],
  onTambahProduk,
  onEditProduk,
  onPerbaruiHarga,
  onNonaktifkanProduk,
  onAktifkanProduk,
}) {
  const isPemilik = sesi?.peran === "pemilik";

  const [keyword, setKeyword] = useState("");
  const [selectedKategoriId, setSelectedKategoriId] = useState(0);

  const [appliedFilter, setAppliedFilter] = useState(DEFAULT_FILTER);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [draftFilter, setDraftFilter] = useState(DEFAULT_FILTER);

  const [openMenuId, setOpenMenuId] = useState(null);

  const [productModalMode, setProductModalMode] = useState(null);
  const [targetEditProduk, setTargetEditProduk] = useState(null);
  const [namaProduk, setNamaProduk] = useState("");
  const [idKategori, setIdKategori] = useState("");
  const [satuan, setSatuan] = useState("pcs");
  const [harga, setHarga] = useState("");
  const [productFormError, setProductFormError] = useState(null);
  const [submittingProduct, setSubmittingProduct] = useState(false);

  const [rawImageSrc, setRawImageSrc] = useState("");
  const [isImageModified, setIsImageModified] = useState(false);
  const [zoom, setZoom] = useState(1.15);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);
  const previewBoxRef = useRef(null);
  const dragStartRef = useRef({ pointerX: 0, pointerY: 0, origX: 0, origY: 0 });

  const [editingHargaProduk, setEditingHargaProduk] = useState(null);
  const [hargaInput, setHargaInput] = useState("");
  const [priceError, setPriceError] = useState(null);
  const [savingPrice, setSavingPrice] = useState(false);

  const [targetDeactivate, setTargetDeactivate] = useState(null);
  const [submittingDeactivate, setSubmittingDeactivate] = useState(false);

  useEffect(() => {
    if (openMenuId === null) return;
    const handleClickOutside = () => setOpenMenuId(null);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [openMenuId]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilter.sortBy !== "urutan_tambah") count += 1;
    if (appliedFilter.minHarga !== "" && Number(appliedFilter.minHarga) > 0)
      count += 1;
    if (appliedFilter.maxHarga !== "" && Number(appliedFilter.maxHarga) > 0)
      count += 1;
    if (isPemilik && appliedFilter.statusProduk !== "semua") count += 1;
    return count;
  }, [appliedFilter, isPemilik]);

  const filtered = useMemo(() => {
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

    const result = produk.filter((p) => {
      const effectiveStatus = isPemilik ? appliedFilter.statusProduk : "aktif";
      const matchStatus =
        effectiveStatus === "semua"
          ? true
          : effectiveStatus === "aktif"
            ? p.statusAktif
            : !p.statusAktif;

      const matchKat =
        selectedKategoriId === 0 || p.idKategori === selectedKategoriId;
      const matchSearch = !clean || p.namaProduk.toLowerCase().includes(clean);

      const numericHarga = Number(p.harga) || 0;
      const matchMin = minVal > 0 ? numericHarga >= minVal : true;
      const matchMax = maxVal > 0 ? numericHarga <= maxVal : true;

      return matchStatus && matchKat && matchSearch && matchMin && matchMax;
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
  }, [produk, keyword, selectedKategoriId, appliedFilter, isPemilik]);

  const openFilterModal = () => {
    setOpenMenuId(null);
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

  const resetImageEditor = () => {
    setRawImageSrc("");
    setIsImageModified(false);
    setZoom(1.15);
    setOffset({ x: 0, y: 0 });
    setRotation(0);
    setIsDragging(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openAddModal = () => {
    setOpenMenuId(null);
    setProductModalMode("add");
    setTargetEditProduk(null);
    setNamaProduk("");
    setIdKategori("");
    setSatuan("pcs");
    setHarga("");
    setProductFormError(null);
    resetImageEditor();
  };

  const openEditProdukModal = (item) => {
    if (!item.statusAktif) return;
    setOpenMenuId(null);
    setProductModalMode("edit");
    setTargetEditProduk(item);
    setNamaProduk(item.namaProduk || "");
    setIdKategori(String(item.idKategori || ""));
    const foundSatuan = DAFTAR_SATUAN.find(
      (s) =>
        s.value.toLowerCase() ===
        String(item.satuan || "pcs")
          .trim()
          .toLowerCase(),
    );
    setSatuan(foundSatuan ? foundSatuan.value : "pcs");
    setHarga(String(Math.round(Number(item.harga) || 0)));
    setProductFormError(null);
    resetImageEditor();
    if (item.gambar) {
      setRawImageSrc(item.gambar);
      setZoom(1);
    }
  };

  const closeProductModal = () => {
    if (submittingProduct) return;
    setProductModalMode(null);
    setTargetEditProduk(null);
    setProductFormError(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProductFormError("File harus berupa gambar (JPG, PNG, atau WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProductFormError("Ukuran foto maksimal 5 MB.");
      return;
    }

    setProductFormError(null);
    const reader = new FileReader();
    reader.onload = () => {
      setRawImageSrc(String(reader.result));
      setIsImageModified(true);
      setZoom(1.15);
      setOffset({ x: 0, y: 0 });
      setRotation(0);
    };
    reader.onerror = () => setProductFormError("Gagal membaca file gambar.");
    reader.readAsDataURL(file);
  };

  const handlePointerDown = (e) => {
    if (!rawImageSrc) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    setIsImageModified(true);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.pointerX;
    const dy = e.clientY - dragStartRef.current.pointerY;
    setOffset({
      x: dragStartRef.current.origX + dx,
      y: dragStartRef.current.origY + dy,
    });
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setIsDragging(false);
  };

  const handleSubmitProductForm = async (e) => {
    e.preventDefault();
    setProductFormError(null);

    if (!namaProduk.trim()) {
      setProductFormError("Nama produk wajib diisi");
      return;
    }
    if (!idKategori) {
      setProductFormError("Kategori wajib dipilih");
      return;
    }
    if (!satuan) {
      setProductFormError("Satuan produk wajib dipilih");
      return;
    }
    const parsedHarga = Number(harga.trim());
    if (!harga.trim() || !Number.isFinite(parsedHarga)) {
      setProductFormError("Harga harus berupa angka");
      return;
    }
    if (parsedHarga <= 0) {
      setProductFormError("Harga harus lebih dari 0");
      return;
    }

    setSubmittingProduct(true);
    try {
      let finalGambar = null;
      if (rawImageSrc) {
        if (productModalMode === "edit" && !isImageModified) {
          finalGambar = rawImageSrc;
        } else {
          const rect = previewBoxRef.current?.getBoundingClientRect();
          finalGambar = await renderCroppedImage({
            src: rawImageSrc,
            zoom,
            offsetX: offset.x,
            offsetY: offset.y,
            rotation,
            previewWidth: rect?.width || 360,
            previewHeight: rect?.height || 225,
          });
        }
      }

      if (productModalMode === "add") {
        const res = await onTambahProduk({
          namaProduk: namaProduk.trim(),
          idKategori,
          satuan,
          harga: harga.trim(),
          gambar: finalGambar,
        });
        if (res.ok) {
          closeProductModal();
        } else {
          setProductFormError(res.pesan || "Produk gagal disimpan");
        }
      } else if (productModalMode === "edit" && targetEditProduk) {
        if (!onEditProduk) {
          setProductFormError("Endpoint edit detail produk belum terhubung.");
          return;
        }

        const res = await onEditProduk(targetEditProduk.idProduk, {
          namaProduk: namaProduk.trim(),
          idKategori,
          satuan,
          gambar: finalGambar,
        });

        if (!res.ok) {
          setProductFormError(res.pesan || "Perubahan produk gagal disimpan");
          return;
        }

        const hargaLama = Math.round(Number(targetEditProduk.harga) || 0);
        if (parsedHarga !== hargaLama && onPerbaruiHarga) {
          const resHarga = await onPerbaruiHarga(
            targetEditProduk.idProduk,
            harga.trim(),
          );
          if (!resHarga.ok) {
            setProductFormError(
              resHarga.pesan ||
                "Detail tersimpan, tetapi harga gagal diperbarui",
            );
            return;
          }
        }

        closeProductModal();
      }
    } catch {
      setProductFormError("Gagal memproses gambar atau menyimpan produk");
    } finally {
      setSubmittingProduct(false);
    }
  };

  const openEditHargaModal = (item) => {
    if (!item.statusAktif) return;
    setOpenMenuId(null);
    setEditingHargaProduk(item);
    setHargaInput(String(Math.round(Number(item.harga) || 0)));
    setPriceError(null);
  };

  const closeEditHargaModal = () => {
    if (savingPrice) return;
    setEditingHargaProduk(null);
    setHargaInput("");
    setPriceError(null);
  };

  const handleSubmitHarga = async (e) => {
    e.preventDefault();
    if (!editingHargaProduk) return;
    setPriceError(null);

    const trimmed = hargaInput.trim();
    if (!trimmed) {
      setPriceError("Harga harus berupa angka");
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) {
      setPriceError("Harga harus berupa angka");
      return;
    }
    if (parsed <= 0) {
      setPriceError("Harga harus lebih dari 0");
      return;
    }

    setSavingPrice(true);
    try {
      const res = await onPerbaruiHarga(editingHargaProduk.idProduk, trimmed);
      if (res.ok) {
        setEditingHargaProduk(null);
        setHargaInput("");
      } else {
        setPriceError(res.pesan || "Perubahan belum berhasil disimpan");
      }
    } catch {
      setPriceError("Perubahan belum berhasil disimpan");
    } finally {
      setSavingPrice(false);
    }
  };

  const handleConfirmNonaktifkan = async () => {
    if (!targetDeactivate) return;
    setSubmittingDeactivate(true);
    try {
      const res = await onNonaktifkanProduk(targetDeactivate.idProduk);
      if (res.ok) {
        setTargetDeactivate(null);
      }
    } finally {
      setSubmittingDeactivate(false);
    }
  };

  const parsedPreview = Number(hargaInput.trim());
  const showPreview =
    hargaInput.trim() !== "" &&
    Number.isFinite(parsedPreview) &&
    parsedPreview > 0;

  return (
    <div className="space-y-5 pb-24">
      {/* Header Judul */}
      <div>
        <h1 className="font-display text-2xl font-extrabold text-neutral-900 tracking-tight">
          Kelola Produk & Harga
        </h1>
        <p className="text-sm text-neutral-600 mt-0.5">
          {isPemilik
            ? "Perbarui harga jual, edit detail produk, atau atur status tampil produk."
            : "Pilih produk untuk memperbarui harga jual aktif secara langsung."}
        </p>
      </div>

      {/* Floating Action Button (FAB) Tambah Produk di Pojok Kanan Bawah */}
      {isPemilik && (
        <button
          type="button"
          onClick={openAddModal}
          aria-label="Tambah Produk Baru"
          className="fixed bottom-20 right-5 sm:right-8 md:bottom-8 z-40 h-14 px-5 rounded-full bg-[#C40000] text-white font-display font-bold text-sm shadow-lg shadow-red-900/25 hover:bg-[#A30000] active:scale-95 transition-all inline-flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
          <span>Tambah Produk</span>
        </button>
      )}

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
            {keyword ? (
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
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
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
      {filtered.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center">
          <p className="text-base font-semibold text-neutral-900">
            Tidak ada produk yang cocok
          </p>
          <p className="text-sm text-neutral-500 mt-1">
            Ubah filter, kategori, atau kata kunci pencarian.
          </p>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={() => setAppliedFilter({ ...DEFAULT_FILTER })}
              className="mt-4 px-4 py-2 rounded-xl bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
            >
              Atur Ulang Filter
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {filtered.map((item) => {
            const isMenuOpen = openMenuId === item.idProduk;

            return (
              <div
                key={item.idProduk}
                className={`relative bg-white border rounded-2xl flex flex-col justify-between transition-colors ${
                  item.statusAktif
                    ? "border-neutral-200 hover:border-neutral-300"
                    : "border-neutral-200 bg-neutral-50/70"
                }`}
              >
                {/* Dropdown Titik 3 di Sudut Kanan Atas Card (Khusus Pemilik) */}
                {isPemilik && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-3 right-3 z-20"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId((prev) =>
                          prev === item.idProduk ? null : item.idProduk,
                        )
                      }
                      aria-label={`Opsi untuk ${item.namaProduk}`}
                      aria-expanded={isMenuOpen}
                      aria-haspopup="menu"
                      className="w-9 h-9 rounded-xl bg-white/95 backdrop-blur-xs border border-neutral-200/90 shadow-xs text-neutral-700 hover:text-neutral-900 hover:bg-white flex items-center justify-center transition-all active:scale-95"
                    >
                      <MoreVertical className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {isMenuOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-1.5 w-48 rounded-2xl bg-white border border-neutral-200 shadow-lg py-1.5 z-30"
                      >
                        {item.statusAktif ? (
                          <>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => openEditProdukModal(item)}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-neutral-900 hover:bg-neutral-50 flex items-center gap-3 transition-colors"
                            >
                              <Pencil
                                className="w-4 h-4 text-neutral-700"
                                aria-hidden="true"
                              />
                              <span>Edit Produk</span>
                            </button>

                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setOpenMenuId(null);
                                setTargetDeactivate(item);
                              }}
                              className="w-full px-4 py-2.5 text-left text-sm font-semibold text-neutral-900 hover:bg-neutral-50 flex items-center gap-3 transition-colors"
                            >
                              <EyeOff
                                className="w-4 h-4 text-neutral-700"
                                aria-hidden="true"
                              />
                              <span>Nonaktifkan</span>
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpenMenuId(null);
                              onAktifkanProduk(item.idProduk);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm font-semibold text-emerald-700 hover:bg-emerald-50 flex items-center gap-3 transition-colors"
                          >
                            <RotateCcw className="w-4 h-4" aria-hidden="true" />
                            <span>Aktifkan Kembali</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Konten Atas: Foto, Info Produk & Kotak Harga */}
                <div>
                  <div className="aspect-[16/10] w-full bg-neutral-100 border-b border-neutral-100 rounded-t-2xl overflow-hidden flex items-center justify-center">
                    {item.gambar ? (
                      <img
                        src={item.gambar}
                        alt={item.namaProduk}
                        loading="lazy"
                        className={`w-full h-full object-cover ${
                          item.statusAktif ? "" : "grayscale opacity-70"
                        }`}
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

                  <div className="px-4 sm:px-5 pt-4 pb-0">
                    <h2 className="font-display text-lg font-extrabold text-neutral-900 leading-snug">
                      {item.namaProduk}
                    </h2>
                    <p className="text-xs font-medium text-neutral-500 mt-0.5">
                      {item.namaKategori} · per {item.satuan || "pcs"}
                    </p>

                    {/* Kotak Harga Abu-abu Lembut */}
                    <div className="mt-3 p-3.5 rounded-2xl bg-neutral-100/90">
                      <p className="text-xs font-medium text-neutral-500">
                        Harga Jual
                      </p>
                      <p
                        className={`font-display text-2xl font-extrabold tabular-nums mt-0.5 ${
                          item.statusAktif
                            ? "text-neutral-900"
                            : "text-neutral-500"
                        }`}
                      >
                        {formatRupiah(item.harga)}
                      </p>
                    </div>

                    {/* Indikator Status & Waktu Pembaruan */}
                    <div className="mt-2.5 flex items-center gap-2 text-xs">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          item.statusAktif ? "bg-emerald-600" : "bg-neutral-400"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-semibold ${
                          item.statusAktif
                            ? "text-emerald-700"
                            : "text-neutral-500"
                        }`}
                      >
                        {item.statusAktif ? "Aktif" : "Nonaktif"}
                      </span>
                      {item.diperbaruiPada && (
                        <span className="text-neutral-400 truncate">
                          · Diperbarui{" "}
                          {formatTanggalSingkat(item.diperbaruiPada)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tombol Edit Harga di Bagian Bawah Card */}
                <div className="px-4 sm:px-5 pt-2.5 pb-4 sm:pb-5">
                  <button
                    type="button"
                    disabled={!item.statusAktif}
                    onClick={() => openEditHargaModal(item)}
                    className={`w-full min-h-[44px] px-4 py-2 rounded-xl border-[1.5px] font-display text-sm sm:text-base font-bold transition-all inline-flex items-center justify-center ${
                      item.statusAktif
                        ? "bg-white border-[#C40000] text-[#C40000] hover:bg-red-50 active:scale-[0.99]"
                        : "bg-neutral-100 border-neutral-200 text-neutral-400 cursor-not-allowed"
                    }`}
                  >
                    Edit Harga
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal 1: Filter dan Urutan */}
      {showFilterModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-filter-title"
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
                id="modal-filter-title"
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
                      htmlFor="filter-min-harga"
                      className="block text-xs font-medium text-neutral-500 mb-1.5"
                    >
                      Minimum
                    </label>
                    <div className="flex items-center h-11 px-3 rounded-xl border border-neutral-200 bg-white focus-within:border-[#C40000] focus-within:ring-2 focus-within:ring-[#C40000]/15">
                      <span className="text-sm font-medium text-neutral-400 pr-2.5 border-r border-neutral-200">
                        Rp
                      </span>
                      <input
                        id="filter-min-harga"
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
                      htmlFor="filter-max-harga"
                      className="block text-xs font-medium text-neutral-500 mb-1.5"
                    >
                      Maksimum
                    </label>
                    <div className="flex items-center h-11 px-3 rounded-xl border border-neutral-200 bg-white focus-within:border-[#C40000] focus-within:ring-2 focus-within:ring-[#C40000]/15">
                      <span className="text-sm font-medium text-neutral-400 pr-2.5 border-r border-neutral-200">
                        Rp
                      </span>
                      <input
                        id="filter-max-harga"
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

              {isPemilik && (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                    STATUS PRODUK
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "semua", label: "Semua" },
                      { id: "aktif", label: "Aktif" },
                      { id: "nonaktif", label: "Nonaktif" },
                    ].map((st) => {
                      const active = draftFilter.statusProduk === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() =>
                            setDraftFilter((prev) => ({
                              ...prev,
                              statusProduk: st.id,
                            }))
                          }
                          className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                            active
                              ? "bg-red-50 border-[#C40000] text-[#C40000] font-semibold"
                              : "bg-white border-neutral-200 text-neutral-800 hover:bg-neutral-50"
                          }`}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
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

      {/* Modal 2: Tambah Produk / Edit Produk */}
      {productModalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-produk-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200 max-h-[92vh] overflow-y-auto">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <div className="flex items-center justify-between gap-3 mb-4">
              <h2
                id="modal-produk-title"
                className="font-display text-lg font-bold text-neutral-900"
              >
                {productModalMode === "add"
                  ? "Tambah Produk Baru"
                  : "Edit Produk"}
              </h2>
              <button
                type="button"
                onClick={closeProductModal}
                aria-label="Tutup form produk"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {productFormError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-sm text-[#991B1B] font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{productFormError}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmitProductForm}
              noValidate
              className="space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-semibold text-neutral-800">
                    Foto Produk{" "}
                    <span className="text-neutral-400 font-normal">
                      (Opsional)
                    </span>
                  </label>
                  {rawImageSrc && (
                    <span className="text-[11px] font-medium text-neutral-500 inline-flex items-center gap-1">
                      <Move className="w-3 h-3" aria-hidden="true" />
                      Geser foto untuk mengatur posisi
                    </span>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {rawImageSrc ? (
                  <div className="space-y-2.5">
                    <div
                      ref={previewBoxRef}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerCancel={handlePointerUp}
                      className={`relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-neutral-300 bg-white select-none touch-none ${
                        isDragging ? "cursor-grabbing" : "cursor-grab"
                      }`}
                    >
                      <img
                        src={rawImageSrc}
                        alt="Atur posisi foto produk"
                        draggable={false}
                        style={{
                          transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${zoom})`,
                          transformOrigin: "center center",
                        }}
                        className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-75"
                      />

                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 border border-white/40 transition-opacity ${
                          isDragging ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <div className="absolute inset-y-0 left-1/3 w-px bg-black/20" />
                        <div className="absolute inset-y-0 left-2/3 w-px bg-black/20" />
                        <div className="absolute inset-x-0 top-1/3 h-px bg-black/20" />
                        <div className="absolute inset-x-0 top-2/3 h-px bg-black/20" />
                      </div>

                      <div
                        onPointerDown={(e) => e.stopPropagation()}
                        className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10"
                      >
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-2.5 py-1.5 rounded-lg bg-white/95 text-neutral-800 text-xs font-semibold shadow-sm border border-neutral-200 hover:bg-white transition-colors"
                        >
                          Ganti
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            resetImageEditor();
                            setIsImageModified(true);
                          }}
                          aria-label="Hapus foto"
                          className="p-1.5 rounded-lg bg-red-600 text-white shadow-sm hover:bg-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setIsImageModified(true);
                            setZoom((z) =>
                              Math.max(0.6, Number((z - 0.15).toFixed(2))),
                            );
                          }}
                          aria-label="Perkecil foto"
                          className="p-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                        >
                          <ZoomOut className="w-4 h-4" />
                        </button>

                        <input
                          type="range"
                          min="0.6"
                          max="3"
                          step="0.05"
                          value={zoom}
                          onChange={(e) => {
                            setIsImageModified(true);
                            setZoom(Number(e.target.value));
                          }}
                          aria-label="Atur tingkat perbesaran foto"
                          className="flex-1 accent-[#C40000] cursor-pointer"
                        />

                        <button
                          type="button"
                          onClick={() => {
                            setIsImageModified(true);
                            setZoom((z) =>
                              Math.min(3, Number((z + 0.15).toFixed(2))),
                            );
                          }}
                          aria-label="Perbesar foto"
                          className="p-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                        >
                          <ZoomIn className="w-4 h-4" />
                        </button>

                        <span className="text-xs font-semibold text-neutral-600 tabular-nums w-11 text-right">
                          {Math.round(zoom * 100)}%
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-neutral-200/80">
                        <button
                          type="button"
                          onClick={() => {
                            setIsImageModified(true);
                            setRotation((prev) => (prev + 90) % 360);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 inline-flex items-center gap-1.5"
                        >
                          <RotateCw
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                          <span>Putar 90°</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setIsImageModified(true);
                            setZoom(1.15);
                            setOffset({ x: 0, y: 0 });
                            setRotation(0);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 inline-flex items-center gap-1.5"
                        >
                          <RotateCcw
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          />
                          <span>Reset Posisi</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-6 px-4 rounded-2xl border-2 border-dashed border-neutral-300 hover:border-[#C40000] bg-neutral-50/70 hover:bg-red-50/30 transition-colors flex flex-col items-center justify-center gap-1.5 text-center"
                  >
                    <ImagePlus
                      className="w-7 h-7 text-neutral-400"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-neutral-700">
                      Pilih Foto Produk
                    </span>
                    <span className="text-xs text-neutral-500">
                      Format JPG, PNG, atau WebP (maks. 5 MB)
                    </span>
                  </button>
                )}
              </div>

              <div>
                <label
                  htmlFor="form-nama-produk"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Nama Produk
                </label>
                <input
                  id="form-nama-produk"
                  type="text"
                  value={namaProduk}
                  onChange={(e) => setNamaProduk(e.target.value)}
                  placeholder="Contoh: Wortel"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C40000]/25 focus:border-[#C40000]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="form-kategori-produk"
                    className="block text-sm font-semibold text-neutral-800 mb-1.5"
                  >
                    Kategori
                  </label>
                  <select
                    id="form-kategori-produk"
                    value={idKategori}
                    onChange={(e) => setIdKategori(e.target.value)}
                    className="w-full min-w-0 min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#C40000]/25 focus:border-[#C40000]"
                  >
                    <option value="">Pilih kategori</option>
                    {kategori.map((kat) => (
                      <option
                        key={kat.idKategori}
                        value={String(kat.idKategori)}
                      >
                        {kat.namaKategori}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="form-satuan-produk"
                    className="block text-sm font-semibold text-neutral-800 mb-1.5"
                  >
                    Satuan
                  </label>
                  <select
                    id="form-satuan-produk"
                    value={satuan}
                    onChange={(e) => setSatuan(e.target.value)}
                    className="w-full min-w-0 min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#C40000]/25 focus:border-[#C40000]"
                  >
                    {DAFTAR_SATUAN.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="form-harga-produk"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Harga (Rp)
                </label>
                <input
                  id="form-harga-produk"
                  type="text"
                  inputMode="numeric"
                  value={harga}
                  onChange={(e) => setHarga(e.target.value.replace(/\D/g, ""))}
                  placeholder="Contoh: 12000"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 tabular-nums placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C40000]/25 focus:border-[#C40000]"
                />
                <p className="text-xs text-neutral-500 mt-1">
                  Catatan: jika harga eceran dan grosir berbeda, catat sebagai
                  dua entri produk terpisah.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeProductModal}
                  disabled={submittingProduct}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submittingProduct}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C40000] text-white font-semibold text-sm hover:bg-[#A30000] disabled:opacity-60 transition-colors"
                >
                  {submittingProduct ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Edit Harga Cepat (Dari Tombol Bawah Card) */}
      {editingHargaProduk && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-update-harga-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200 max-h-[90vh] overflow-y-auto">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                {editingHargaProduk.gambar ? (
                  <img
                    src={editingHargaProduk.gambar}
                    alt={editingHargaProduk.namaProduk}
                    className="w-14 h-14 rounded-xl object-cover border border-neutral-200 shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-400 shrink-0">
                    <Package
                      className="w-6 h-6 stroke-[1.5]"
                      aria-hidden="true"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-medium text-neutral-500 truncate">
                    {editingHargaProduk.namaKategori} · per{" "}
                    {editingHargaProduk.satuan || "pcs"}
                  </p>
                  <h2
                    id="modal-update-harga-title"
                    className="font-display text-lg font-bold text-neutral-900 mt-0.5 leading-snug"
                  >
                    {editingHargaProduk.namaProduk}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={closeEditHargaModal}
                aria-label="Tutup form edit harga"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 mb-4 flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-600">
                Harga saat ini
              </span>
              <span className="font-display font-bold text-base text-neutral-900 tabular-nums">
                {formatRupiah(editingHargaProduk.harga)}
              </span>
            </div>

            {priceError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-sm text-[#991B1B] font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{priceError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitHarga} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="input-harga-baru"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Harga Baru (Rp)
                </label>
                <input
                  id="input-harga-baru"
                  type="text"
                  inputMode="numeric"
                  autoFocus
                  value={hargaInput}
                  onChange={(e) => setHargaInput(e.target.value)}
                  placeholder="Contoh: 15000"
                  className="w-full min-h-[52px] px-4 py-3 bg-white border border-neutral-300 rounded-xl font-display text-xl font-bold text-neutral-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C40000]/25 focus:border-[#C40000]"
                />
                {showPreview && (
                  <p className="text-xs text-neutral-500 mt-1.5 tabular-nums">
                    Pratinjau tampilan pembeli:{" "}
                    <strong className="text-neutral-900">
                      {formatRupiah(parsedPreview)}
                    </strong>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={closeEditHargaModal}
                  disabled={savingPrice}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingPrice}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C40000] text-white font-semibold text-sm hover:bg-[#A30000] disabled:opacity-60 transition-colors"
                >
                  {savingPrice ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 4: Konfirmasi Nonaktifkan Produk */}
      {targetDeactivate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-nonaktif-produk-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <h2
              id="modal-nonaktif-produk-title"
              className="font-display text-lg font-bold text-neutral-900"
            >
              Nonaktifkan {targetDeactivate.namaProduk}?
            </h2>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              Produk akan disembunyikan dari daftar harga pembeli, tetapi data
              produk tetap tersimpan dan dapat diaktifkan kembali kapan saja.
            </p>

            <div className="mt-4 p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-between text-sm">
              <span className="font-medium text-neutral-700 truncate pr-2">
                {targetDeactivate.namaProduk}
              </span>
              <span className="font-bold text-neutral-900 tabular-nums shrink-0">
                {formatRupiah(targetDeactivate.harga)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <button
                type="button"
                onClick={() => setTargetDeactivate(null)}
                disabled={submittingDeactivate}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmNonaktifkan}
                disabled={submittingDeactivate}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C40000] text-white font-semibold text-sm hover:bg-[#A30000] disabled:opacity-60 transition-colors"
              >
                {submittingDeactivate ? "Memproses..." : "Nonaktifkan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
