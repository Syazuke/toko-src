import { NextResponse } from 'next/server';
import { AuthController } from '../../../../../../controllers/AuthController.js';
import { AkunController } from '../../../../../../controllers/AkunController.js';

export const dynamic = 'force-dynamic';

export async function PATCH(request, context) {
  try {
    const authHeader = request.headers.get('authorization');
    const check = await AuthController.validasiSesi(authHeader, ['pemilik']);
    if (!check.valid) {
      return NextResponse.json({ ok: false, pesan: check.pesan }, { status: check.status });
    }

    const { id } = await context.params;
    const idPengguna = Number(id);
    if (!Number.isInteger(idPengguna) || idPengguna <= 0) {
      return NextResponse.json({ ok: false, pesan: 'ID karyawan tidak valid' }, { status: 400 });
    }

    const result = await AkunController.nonaktifkanAkun(idPengguna);
    return NextResponse.json(result, { status: result.status });
  } catch (error) {
    return NextResponse.json(
      { ok: false, pesan: error?.message || 'Akun karyawan gagal dinonaktifkan.' },
      { status: 500 }
    );
  }
}
