import crypto from "crypto";
import { PenggunaEntity } from "../entities/PenggunaEntity.js";
import { cocokPassword } from "../utils/password.js";

const SECRET_KEY = process.env.AUTH_SECRET;
if (!SECRET_KEY || SECRET_KEY.trim().length < 32) {
  throw new Error(
    "Konfigurasi fatal: AUTH_SECRET wajib diatur di .env (minimal 32 karakter).",
  );
}

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // Masa berlaku token: 8 jam

function buatTokenSesi(payload) {
  const fullPayload = {
    ...payload,
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const data = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

function bacaTokenSesi(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(data)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (!parsed.exp || Date.now() > parsed.exp) {
      return null; // Token sudah kedaluwarsa
    }
    return parsed;
  } catch {
    return null;
  }
}

export class AuthController {
  static async loginDenganPassword(username, password) {
    const cleanUser = String(username || "")
      .trim()
      .toLowerCase();
    const cleanPass = String(password || "");

    if (!cleanUser || !cleanPass) {
      return {
        ok: false,
        status: 400,
        pesan: "Username dan password wajib diisi.",
      };
    }

    const user = await PenggunaEntity.ambilByUsername(cleanUser);
    if (!user) {
      return { ok: false, status: 401, pesan: "Username atau password salah." };
    }

    const passwordCocok = await cocokPassword(cleanPass, user.password);
    if (!passwordCocok) {
      return { ok: false, status: 401, pesan: "Username atau password salah." };
    }

    if (!user.statusAktif) {
      return {
        ok: false,
        status: 403,
        pesan: "Akun Anda sedang dinonaktifkan.",
      };
    }

    const sesi = {
      idPengguna: user.id,
      uid: user.uid ?? `local-${user.id}`,
      email: user.email,
      username: user.username,
      peran: user.peran,
    };

    const token = buatTokenSesi(sesi);
    return {
      ok: true,
      status: 200,
      pesan: "Login berhasil",
      token,
      pengguna: sesi,
    };
  }

  static async validasiSesi(authHeader, requiredRoles = null) {
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return {
        valid: false,
        status: 401,
        pesan: "Sesi tidak valid. Silakan login kembali.",
      };
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return { valid: false, status: 401, pesan: "Token autentikasi kosong." };
    }

    const decoded = bacaTokenSesi(token);
    if (!decoded?.idPengguna) {
      return {
        valid: false,
        status: 401,
        pesan: "Sesi berakhir atau token tidak valid.",
      };
    }

    const user = await PenggunaEntity.ambilById(decoded.idPengguna);
    if (!user) {
      return { valid: false, status: 401, pesan: "Akun tidak ditemukan." };
    }

    if (!user.statusAktif) {
      return {
        valid: false,
        status: 403,
        pesan: "Akun Anda telah dinonaktifkan.",
      };
    }

    if (requiredRoles && !requiredRoles.includes(user.peran)) {
      return {
        valid: false,
        status: 403,
        pesan: "Akses ditolak untuk peran ini.",
      };
    }

    return {
      valid: true,
      status: 200,
      sesi: {
        idPengguna: user.id,
        uid: user.uid ?? `local-${user.id}`,
        email: user.email,
        username: user.username,
        peran: user.peran,
      },
    };
  }
}
