import { NextResponse } from 'next/server';
import { KategoriController } from '../../../controllers/KategoriController.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const kategori = await KategoriController.daftarKategori();
    return NextResponse.json({ ok: true, kategori });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Gagal memuat kategori.' },
      { status: 500 }
    );
  }
}
