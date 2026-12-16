import { NextResponse } from 'next/server';
import { ProdukController } from '../../../controllers/ProdukController.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const keyword = searchParams.get('q') ?? '';
    const categoryParam = Number(searchParams.get('category') ?? 0);
    const idKategori = Number.isInteger(categoryParam) && categoryParam > 0 ? categoryParam : 0;

    const produk = await ProdukController.tampilkanDaftar(true, { keyword, idKategori });
    return NextResponse.json({ ok: true, produk });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Daftar produk gagal dimuat.' },
      { status: 500 }
    );
  }
}
