"use client";

import React, { useState } from "react";
import {
  UserPlus,
  UserX,
  RotateCcw,
  X,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

export function HalamanKelolaKaryawan({
  karyawan,
  loading,
  onBuatAkun,
  onNonaktifkanAkun,
  onAktifkanAkun,
}) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [targetDeactivate, setTargetDeactivate] = useState(null);
  const [deactivating, setDeactivating] = useState(false);

  const openCreateModal = () => {
    setEmail("");
    setUsername("");
    setPassword("");
    setShowPassword(false);
    setFormError(null);
    setShowCreateModal(true);
  };

  const handleSubmitCreate = async (e) => {
    e.preventDefault();
    setFormError(null);

    if (!email.trim() || !username.trim() || !password.trim()) {
      setFormError("Email, username, dan password wajib diisi");
      return;
    }

    if (password.trim().length < 6) {
      setFormError("Password minimal 6 karakter");
      return;
    }

    setSubmitting(true);
    try {
      const res = await onBuatAkun(email.trim(), username.trim(), password);
      if (res?.ok) {
        setShowCreateModal(false);
      } else {
        setFormError(res?.pesan || "Akun karyawan gagal dibuat");
      }
    } catch {
      setFormError("Akun karyawan gagal dibuat");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmNonaktifkan = async () => {
    if (!targetDeactivate) {
      return;
    }
    setDeactivating(true);
    try {
      const res = await onNonaktifkanAkun(targetDeactivate.idPengguna);
      if (res?.ok) {
        setTargetDeactivate(null);
      }
    } finally {
      setDeactivating(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-neutral-900 tracking-tight">
            Kelola Akun Karyawan
          </h1>
          <p className="text-sm text-neutral-600 mt-0.5">
            Buat akun login karyawan atau nonaktifkan akun karyawan yang sudah
            tidak bekerja.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#C8102E] text-white font-display font-bold text-sm hover:bg-[#A50D26] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <UserPlus className="w-4 h-4" aria-hidden="true" />
          <span>Buat Akun Karyawan</span>
        </button>
      </div>

      {loading ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-14 rounded-xl bg-neutral-100 animate-pulse"
            />
          ))}
        </div>
      ) : karyawan.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded-2xl p-8 text-center">
          <p className="text-base font-semibold text-neutral-900">
            Belum ada akun karyawan
          </p>
          <p className="text-sm text-neutral-500 mt-1">
            Daftarkan akun karyawan agar staf toko dapat membantu memperbarui
            harga produk.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100">
          {karyawan.map((akun) => (
            <div
              key={akun.idPengguna}
              className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <h2 className="font-display font-bold text-base text-neutral-900">
                  {akun.username}
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {akun.email} · Status:{" "}
                  <span
                    className={`font-semibold ${
                      akun.statusAktif ? "text-emerald-700" : "text-[#991B1B]"
                    }`}
                  >
                    {akun.statusAktif ? "Aktif" : "Nonaktif"}
                  </span>
                </p>
              </div>

              <div className="shrink-0">
                {akun.statusAktif ? (
                  <button
                    type="button"
                    onClick={() => setTargetDeactivate(akun)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 bg-red-50/60 text-[#991B1B] text-sm font-semibold hover:bg-red-100 transition-colors inline-flex items-center gap-1.5"
                  >
                    <UserX className="w-4 h-4" aria-hidden="true" />
                    <span>Nonaktifkan</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onAktifkanAkun(akun.idPengguna)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-neutral-300 bg-white text-neutral-800 text-sm font-semibold hover:bg-neutral-50 transition-colors inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Aktifkan</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-buat-akun-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <div className="flex items-center justify-between gap-3 mb-4">
              <h2
                id="modal-buat-akun-title"
                className="font-display text-lg font-bold text-neutral-900"
              >
                Buat Akun Karyawan
              </h2>
              <button
                type="button"
                onClick={() => !submitting && setShowCreateModal(false)}
                aria-label="Tutup form buat akun"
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

            <form
              onSubmit={handleSubmitCreate}
              noValidate
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="buat-email"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Email Karyawan
                </label>
                <input
                  id="buat-email"
                  type="email"
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Contoh: budi.src@gmail.com"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/25 focus:border-[#C8102E]"
                />
              </div>

              <div>
                <label
                  htmlFor="buat-username"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Username
                </label>
                <input
                  id="buat-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Contoh: budi"
                  className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/25 focus:border-[#C8102E]"
                />
              </div>

              <div>
                <label
                  htmlFor="buat-password"
                  className="block text-sm font-semibold text-neutral-800 mb-1.5"
                >
                  Password Login
                </label>
                <div className="relative">
                  <input
                    id="buat-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full min-h-[48px] pl-3.5 pr-11 py-2.5 bg-white border border-neutral-300 rounded-xl text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C8102E]/25 focus:border-[#C8102E]"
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

              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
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
                  {submitting ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {targetDeactivate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-nonaktif-karyawan-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div className="bg-white w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl p-6 shadow-xl border border-neutral-200">
            <div className="w-10 h-1.5 bg-neutral-200 rounded-full mx-auto mb-4 sm:hidden" />

            <h2
              id="modal-nonaktif-karyawan-title"
              className="font-display text-lg font-bold text-neutral-900"
            >
              Nonaktifkan akun &ldquo;{targetDeactivate.username}&rdquo;?
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5">
              Karyawan dengan status nonaktif tidak akan dapat masuk ke panel
              pengelola.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <button
                type="button"
                onClick={() => setTargetDeactivate(null)}
                disabled={deactivating}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-semibold text-sm hover:bg-neutral-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmNonaktifkan}
                disabled={deactivating}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#C8102E] text-white font-semibold text-sm hover:bg-[#A50D26] disabled:opacity-60 transition-colors"
              >
                {deactivating ? "Memproses..." : "Nonaktifkan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
