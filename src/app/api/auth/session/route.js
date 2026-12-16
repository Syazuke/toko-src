import { NextResponse } from "next/server";
import { AuthController } from "../../../../controllers/AuthController.js";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    let body = null;
    try {
      body = await request.json();
    } catch {
      body = null;
    }

    if (body && ("username" in body || "password" in body)) {
      const username =
        typeof body.username === "string" ? body.username.trim() : "";
      const password = typeof body.password === "string" ? body.password : "";

      if (!username || !password.trim()) {
        return NextResponse.json(
          { ok: false, pesan: "Username dan password wajib diisi." },
          { status: 400 },
        );
      }

      const result = await AuthController.loginDenganPassword(
        username,
        password,
      );
      if (!result.ok) {
        return NextResponse.json(
          { ok: false, pesan: result.pesan },
          { status: result.status },
        );
      }
      return NextResponse.json({
        ok: true,
        pesan: result.pesan,
        token: result.token,
        pengguna: result.pengguna,
      });
    }

    const authHeader = request.headers.get("authorization");
    const check = await AuthController.validasiSesi(authHeader);
    if (!check.valid || !check.sesi) {
      return NextResponse.json(
        { ok: false, pesan: check.pesan },
        { status: check.status },
      );
    }
    return NextResponse.json({
      ok: true,
      pesan: "Sesi valid",
      pengguna: check.sesi,
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || "Gagal memproses autentikasi." },
      { status: 500 },
    );
  }
}
