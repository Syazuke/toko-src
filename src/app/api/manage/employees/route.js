import { NextResponse } from "next/server";
import { AuthController } from "../../../../controllers/AuthController.js";
import { AkunController } from "../../../../controllers/AkunController.js";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const authHeader = request.headers.get("authorization");
    const check = await AuthController.validasiSesi(authHeader, ["pemilik"]);
    if (!check.valid) {
      return NextResponse.json(
        { ok: false, pesan: check.pesan },
        { status: check.status },
      );
    }

    const karyawan = await AkunController.daftarAkun();
    return NextResponse.json({ ok: true, karyawan });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || "Gagal memuat daftar karyawan." },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const authHeader = request.headers.get("authorization");
    const check = await AuthController.validasiSesi(authHeader, ["pemilik"]);
    if (!check.valid || !check.sesi) {
      return NextResponse.json(
        { ok: false, pesan: check.pesan },
        { status: check.status },
      );
    }

    const body = await request.json();
    const { email, username, password } = body ?? {};
    const result = await AkunController.buatAkun(
      email,
      username,
      password,
      check.sesi.idPengguna,
    );
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || "Akun karyawan gagal dibuat." },
      { status: 500 },
    );
  }
}
