import { NextResponse } from 'next/server';
import { AuthController } from '../../../../../../controllers/AuthController.js';
import { ProdukController } from '../../../../../../controllers/ProdukController.js';

export const dynamic = 'force-dynamic';

export async function PATCH(request, context) {
  try {
    const authHeader = request.headers.get('authorization');
    const check = await AuthController.validasiSesi(authHeader, ['pemilik']);
    if (!check.valid) {
      return NextResponse.json({ ok: false, pesan: check.pesan }, { status: check.status });
    }

    const { id } = await context.params;
    const idProduk = Number(id);
    if (!Number.isInteger(idProduk) || idProduk <= 0) {
      return NextResponse.json({ ok: false, pesan: 'ID produk tidak valid' }, { status: 400 });
    }

    const result = await ProdukController.nonaktifkanProduk(idProduk);
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Produk gagal dinonaktifkan.' },
      { status: 500 }
    );
  }
}
