import { NextResponse } from "next/server";
import { AuthController } from "../../../../controllers/AuthController.js";
import { ProdukController } from "../../../../controllers/ProdukController.js";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const authHeader = request.headers.get("authorization");
    const check = await AuthController.validasiSesi(authHeader, [
      "karyawan",
      "pemilik",
    ]);
    if (!check.valid || !check.sesi) {
      return NextResponse.json(
        { ok: false, pesan: check.pesan },
        { status: check.status },
      );
    }

    const includeInactive = check.sesi.peran === "pemilik";
    const produk = await ProdukController.tampilkanDaftar(!includeInactive);
    return NextResponse.json({ ok: true, produk });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || "Gagal memuat produk." },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const authHeader = request.headers.get("authorization");
    const check = await AuthController.validasiSesi(authHeader, ["pemilik"]);
    if (!check.valid) {
      return NextResponse.json(
        { ok: false, pesan: check.pesan },
        { status: check.status },
      );
    }

    const body = await request.json();
    const result = await ProdukController.tambahProduk(
      body?.namaProduk,
      body?.idKategori,
      body?.harga,
      body?.gambar ?? null,
      body?.satuan ?? "pcs",
    );
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || "Produk gagal disimpan." },
      { status: 500 },
    );
  }
}
