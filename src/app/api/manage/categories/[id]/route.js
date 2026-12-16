import { NextResponse } from 'next/server';
import { AuthController } from '../../../../../controllers/AuthController.js';
import { KategoriController } from '../../../../../controllers/KategoriController.js';

export const dynamic = 'force-dynamic';

export async function PUT(request, context) {
  try {
    const authHeader = request.headers.get('authorization');
    const check = await AuthController.validasiSesi(authHeader, ['pemilik']);
    if (!check.valid) {
      return NextResponse.json({ ok: false, pesan: check.pesan }, { status: check.status });
    }

    const { id } = await context.params;
    const idKategori = Number(id);
    if (!Number.isInteger(idKategori) || idKategori <= 0) {
      return NextResponse.json({ ok: false, pesan: 'ID kategori tidak valid' }, { status: 400 });
    }

    const body = await request.json();
    const { namaKategori } = body ?? {};
    const result = await KategoriController.ubahKategori(idKategori, namaKategori);
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Kategori gagal diperbarui.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, context) {
  try {
    const authHeader = request.headers.get('authorization');
    const check = await AuthController.validasiSesi(authHeader, ['pemilik']);
    if (!check.valid) {
      return NextResponse.json({ ok: false, pesan: check.pesan }, { status: check.status });
    }

    const { id } = await context.params;
    const idKategori = Number(id);
    if (!Number.isInteger(idKategori) || idKategori <= 0) {
      return NextResponse.json({ ok: false, pesan: 'ID kategori tidak valid' }, { status: 400 });
    }

    const result = await KategoriController.hapusKategori(idKategori);
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Kategori gagal dihapus.' },
      { status: 500 }
    );
  }
}
