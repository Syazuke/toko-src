import { NextResponse } from "next/server";
import { AuthController } from "../../../../controllers/AuthController.js";
import { ProdukController } from "../../../../controllers/ProdukController.js";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const idProduk = Number(resolvedParams.id);
    const produk = await ProdukController.ambilProduk(idProduk);

    if (!produk) {
      return NextResponse.json(
        { ok: false, pesan: "Produk tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true, produk });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || "Gagal memuat detail produk" },
      { status: 500 },
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const authHeader = request.headers.get("authorization");
    const sesiCheck = await AuthController.validasiSesi(authHeader, [
      "pemilik",
    ]);
    if (!sesiCheck.valid) {
      return NextResponse.json(
        { ok: false, pesan: sesiCheck.pesan },
        { status: sesiCheck.status },
      );
    }

    const resolvedParams = await params;
    const idProduk = Number(resolvedParams.id);
    const body = await request.json();

    if (
      typeof body.statusAktif === "boolean" &&
      body.namaProduk === undefined
    ) {
      const res = body.statusAktif
        ? await ProdukController.aktifkanProduk(idProduk)
        : await ProdukController.nonaktifkanProduk(idProduk);

      return NextResponse.json(
        { ok: res.ok, pesan: res.pesan, produk: res.produk ?? null },
        { status: res.status || (res.ok ? 200 : 400) },
      );
    }

    if (body.harga !== undefined && body.namaProduk === undefined) {
      const res = await ProdukController.perbaruiHarga(idProduk, body.harga);
      return NextResponse.json(
        { ok: res.ok, pesan: res.pesan, produk: res.produk ?? null },
        { status: res.status || (res.ok ? 200 : 400) },
      );
    }

    const res = await ProdukController.editProduk(
      idProduk,
      body.namaProduk,
      body.idKategori,
      body.gambar ?? null,
      body.satuan ?? "pcs",
    );

    return NextResponse.json(
      { ok: res.ok, pesan: res.pesan, produk: res.produk ?? null },
      { status: res.status || (res.ok ? 200 : 400) },
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        pesan: error?.message || "Terjadi kesalahan saat memperbarui produk",
      },
      { status: 500 },
    );
  }
}
