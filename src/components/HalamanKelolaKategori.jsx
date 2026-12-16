'use client';

import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, AlertCircle } from 'lucide-react';

export function HalamanKelolaKategori({
  kategori,
  onTambahKategori,
  onUbahKategori,
  onHapusKategori,
}) {
  const [modalMode, setModalMode] = useState(null);
  const [editingKategori, setEditingKategori] = useState(null);
  const [namaInput, setNamaInput] = useState('');
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [targetDelete, setTargetDelete] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openTambah = () => {
    setModalMode('tambah');
    setEditingKategori(null);
    setNamaInput('');
    setFormError(null);
  };

  const openUbah = (kat) => {
    setModalMode('ubah');
    setEditingKategori(kat);
    setNamaInput(kat.namaKategori);
    setFormError(null);
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setFormError(null);
    const clean = namaInput.trim();
    if (!clean) {
      setFormError('Nama kategori wajib diisi');
      return;
    }

    setSubmitting(true);
    try {
      const res =
        modalMode === 'tambah'
          ? await onTambahKategori(clean)
          : editingKategori
            ? await onUbahKategori(editingKategori.idKategori, clean)
            : { ok: false, pesan: 'Kategori tidak ditemukan' };

      if (res.ok) {
        setModalMode(null);
      } else {
        setFormError(res.pesan || 'Gagal menyimpan kategori');
      }
    } catch {
      setFormError('Gagal menyimpan kategori');
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!targetDelete) {
      return;
    }
    setDeleteError(null);
    setDeleting(true);
    try {
      const res = await onHapusKategori(targetDelete.idKategori);
      if (res.ok) {
        setTargetDelete(null);
      } else {
        setDeleteError(res.pesan || 'Kategori gagal dihapus');
      }
    } catch {
      setDeleteError('Kategori gagal dihapus');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-neutral-900 tracking-tight">
            Kelola Kategori Produk
          </h1>
          <p className="text-sm text-neutral-600 mt-0.5">
            Tambah, ubah, atau hapus kategori. Kategori yang masih digunakan produk tidak dapat dihapus.
          </p>
        </div>

        <button
          type="button"
          onClick={openTambah}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#C8102E] text-white font-display font-bold text-sm hover:bg-[#A50D26] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Kategori</span>
        </button>
      </div>

      {kategori.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center">
          <p className="text-base font-semibold text-neutral-900">Belum ada kategori</p>
          <p className="text-sm text-neutral-500 mt-1">
            Tambahkan kategori pertama untuk mengelompokkan produk toko.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100">
          {kategori.map((kat) => (
            <div
              key={kat.idKategori}
              className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <h2 className="font-display font-bold text-base text-neutral-900">
                  {kat.namaKategori}
                </h2>
                <p className="text-xs text-neutral-500 tabular-nums mt-0.5">
                  {kat.jumlahProduk} produk terdaftar
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openUbah(kat)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-neutral-200 bg-white text-neutral-800 text-sm font-semibold hover:bg-neutral-50 transition-colors inline-flex items-center gap-1.5"
                >
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>Ubah</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteError(null);
                    setTargetDelete(kat);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 bg-red-50/60 text-[#991B1B] text-sm font-semibold hover:bg-red-100 transition-colors inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-kategori-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <div className="flex items-center justify-between gap-3 mb-4">
              <h2
                id="modal-kategori-title"
                className="font-display text-lg font-bold text-neutral-900"
              >
                {modalMode === 'tambah' ? 'Tambah Kategori Baru' : 'Ubah Nama Kategori'}
              </h2>
              <button
                type="button"
                onClick={() => !submitting && setModalMode(null)}
                aria-label="Tutup form kategori"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-sm text-[#991B1B] font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitForm} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="input-nama-kategori"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Nama Kategori
                </label>
                <input
                  id="input-nama-kategori"
                  type="text"
                  autoFocus
                  value={namaInput}
                  onChange={(e) => setNamaInput(e.target.value)}
                  placeholder="Contoh: Buah Segar"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/25 focus:border-[#C8102E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  disabled={submitting}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C8102E] text-white font-semibold text-sm hover:bg-[#A50D26] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {targetDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-hapus-kategori-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <h2
              id="modal-hapus-kategori-title"
              className="font-display text-lg font-bold text-neutral-900"
            >
              Hapus kategori &ldquo;{targetDelete.namaKategori}&rdquo;?
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5">
              Kategori hanya dapat dihapus apabila tidak ada produk yang menggunakannya.
            </p>

            {deleteError && (
              <div
                role="alert"
                className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-sm text-[#991B1B] font-medium"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{deleteError}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mt-5">
              <button
                type="button"
                onClick={() => setTargetDelete(null)}
                disabled={deleting}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C8102E] text-white font-semibold text-sm hover:bg-[#A50D26] disabled:opacity-60 transition-colors"
              >
                {deleting ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
