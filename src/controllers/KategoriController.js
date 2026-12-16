import { KategoriEntity } from '../entities/KategoriEntity.js';

export class KategoriController {
  static async daftarKategori() {
    return await KategoriEntity.ambilSemua();
  }

  static async tambahKategori(namaInput) {
    const nama = typeof namaInput === 'string' ? namaInput.trim() : '';
    if (!nama) {
      return { ok: false, status: 400, pesan: 'Nama kategori wajib diisi' };
    }
    if (await KategoriEntity.cekNamaTerdaftar(nama)) {
      return { ok: false, status: 409, pesan: 'Nama kategori sudah digunakan' };
    }
    try {
      const created = await KategoriEntity.simpan(nama);
      return { ok: true, status: 201, pesan: 'Kategori berhasil disimpan', kategori: created };
    } catch {
      return { ok: false, status: 500, pesan: 'Kategori gagal disimpan' };
    }
  }

  static async ubahKategori(idKategori, namaBaruInput) {
    const existing = await KategoriEntity.ambilById(idKategori);
    if (!existing) {
      return { ok: false, status: 404, pesan: 'Kategori tidak ditemukan' };
    }
    const namaBaru = typeof namaBaruInput === 'string' ? namaBaruInput.trim() : '';
    if (!namaBaru) {
      return { ok: false, status: 400, pesan: 'Nama kategori wajib diisi' };
    }
    if (await KategoriEntity.cekNamaTerdaftar(namaBaru, idKategori)) {
      return { ok: false, status: 409, pesan: 'Nama kategori sudah digunakan' };
    }
    try {
      const updated = await KategoriEntity.ubahNama(idKategori, namaBaru);
      if (!updated) {
        return { ok: false, status: 500, pesan: 'Kategori gagal diperbarui' };
      }
      return { ok: true, status: 200, pesan: 'Kategori berhasil disimpan' };
    } catch {
      return { ok: false, status: 500, pesan: 'Kategori gagal diperbarui' };
    }
  }

  static async hapusKategori(idKategori) {
    const existing = await KategoriEntity.ambilById(idKategori);
    if (!existing) {
      return { ok: false, status: 404, pesan: 'Kategori tidak ditemukan' };
    }
    if (!(await KategoriEntity.bisaDihapus(idKategori))) {
      return { ok: false, status: 409, pesan: 'Kategori masih digunakan oleh produk' };
    }
    try {
      const deleted = await KategoriEntity.hapus(idKategori);
      if (!deleted) {
        return { ok: false, status: 500, pesan: 'Kategori gagal dihapus' };
      }
      return { ok: true, status: 200, pesan: 'Kategori berhasil dihapus' };
    } catch {
      return { ok: false, status: 500, pesan: 'Kategori gagal dihapus' };
    }
  }
}
