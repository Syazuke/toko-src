import { PenggunaEntity } from "../entities/PenggunaEntity.js";

export class AkunController {
  static async daftarAkun() {
    return await PenggunaEntity.ambilSemuaKaryawan();
  }

  static async buatAkun(emailInput, usernameInput, passwordInput, dibuatOleh) {
    const email =
      typeof emailInput === "string" ? emailInput.trim().toLowerCase() : "";
    const username =
      typeof usernameInput === "string" ? usernameInput.trim() : "";
    const password = typeof passwordInput === "string" ? passwordInput : "";

    if (!email || !username || !password.trim()) {
      return {
        ok: false,
        status: 400,
        pesan: "Email, username, dan password wajib diisi",
      };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, status: 400, pesan: "Format email tidak valid" };
    }
    if (username.length < 3 || /\s/.test(username)) {
      return {
        ok: false,
        status: 400,
        pesan: "Username minimal 3 karakter dan tidak boleh mengandung spasi",
      };
    }
    if (password.trim().length < 6) {
      return {
        ok: false,
        status: 400,
        pesan: "Password minimal 6 karakter",
      };
    }
    if (await PenggunaEntity.cekEmailTerdaftar(email)) {
      return { ok: false, status: 409, pesan: "Email sudah terdaftar" };
    }
    if (await PenggunaEntity.cekUsernameTerdaftar(username)) {
      return { ok: false, status: 409, pesan: "Username tidak tersedia" };
    }

    try {
      const created = await PenggunaEntity.simpanKaryawan({
        email,
        username,
        password,
        dibuatOleh,
      });
      return {
        ok: true,
        status: 201,
        pesan: "Akun karyawan berhasil dibuat",
        akun: created,
      };
    } catch (error) {
      console.error("Gagal menyimpan akun karyawan:", error);
      return { ok: false, status: 500, pesan: "Akun karyawan gagal dibuat" };
    }
  }

  static async nonaktifkanAkun(idPengguna) {
    const target = await PenggunaEntity.ambilById(idPengguna);
    if (!target || target.peran !== "karyawan") {
      return { ok: false, status: 404, pesan: "Akun karyawan tidak ditemukan" };
    }
    try {
      const ok = await PenggunaEntity.nonaktifkan(idPengguna);
      if (!ok) {
        return {
          ok: false,
          status: 500,
          pesan: "Akun karyawan gagal dinonaktifkan",
        };
      }
      return {
        ok: true,
        status: 200,
        pesan: "Akun karyawan berhasil dinonaktifkan",
      };
    } catch {
      return {
        ok: false,
        status: 500,
        pesan: "Akun karyawan gagal dinonaktifkan",
      };
    }
  }

  static async aktifkanAkun(idPengguna) {
    const target = await PenggunaEntity.ambilById(idPengguna);
    if (!target || target.peran !== "karyawan") {
      return { ok: false, status: 404, pesan: "Akun karyawan tidak ditemukan" };
    }
    try {
      const ok = await PenggunaEntity.aktifkan(idPengguna);
      if (!ok) {
        return {
          ok: false,
          status: 500,
          pesan: "Akun karyawan gagal diaktifkan",
        };
      }
      return {
        ok: true,
        status: 200,
        pesan: "Akun karyawan berhasil diaktifkan kembali",
      };
    } catch {
      return {
        ok: false,
        status: 500,
        pesan: "Akun karyawan gagal diaktifkan",
      };
    }
  }
}
