import { NextResponse } from 'next/server';
import { AuthController } from '../../../../controllers/AuthController.js';
import { KategoriController } from '../../../../controllers/KategoriController.js';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const authHeader = request.headers.get('authorization');
    const check = await AuthController.validasiSesi(authHeader, ['pemilik']);
    if (!check.valid) {
      return NextResponse.json({ ok: false, pesan: check.pesan }, { status: check.status });
    }

    const body = await request.json();
    const { namaKategori } = body ?? {};
    const result = await KategoriController.tambahKategori(namaKategori);
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Kategori gagal disimpan.' },
      { status: 500 }
    );
  }
}
