import { KategoriEntity } from "../entities/KategoriEntity.js";
import { ProdukEntity } from "../entities/ProdukEntity.js";

export class ProdukController {
  static async tampilkanDaftar(onlyActive = true, filter = {}) {
    if (onlyActive) {
      return await ProdukEntity.ambilSemuaAktif(filter);
    }
    return await ProdukEntity.ambilSemua(true);
  }

  static async ambilProduk(idProduk) {
    return await ProdukEntity.ambilById(idProduk);
  }

  static async perbaruiHarga(idProduk, hargaInput) {
    const existing = await ProdukEntity.ambilById(idProduk);
    if (!existing) {
      return { ok: false, status: 404, pesan: "Produk tidak ditemukan" };
    }

    const cekHarga = ProdukEntity.validasiHarga(hargaInput);
    if (!cekHarga.valid || cekHarga.nilai === undefined) {
      return {
        ok: false,
        status: 400,
        pesan: cekHarga.pesan ?? "Harga tidak valid",
      };
    }

    try {
      const updated = await ProdukEntity.ubahHarga(idProduk, cekHarga.nilai);
      if (!updated) {
        return {
          ok: false,
          status: 500,
          pesan: "Perubahan belum berhasil disimpan",
        };
      }
      return {
        ok: true,
        status: 200,
        pesan: "Harga berhasil diperbarui",
        produk: updated,
      };
    } catch {
      return {
        ok: false,
        status: 500,
        pesan: "Perubahan belum berhasil disimpan",
      };
    }
  }

  static async tambahProduk(
    namaProdukInput,
    idKategoriInput,
    hargaInput,
    gambarInput = null,
    satuanInput = "pcs",
  ) {
    const namaProduk =
      typeof namaProdukInput === "string" ? namaProdukInput.trim() : "";

    if (!namaProduk) {
      return { ok: false, status: 400, pesan: "Nama produk wajib diisi" };
    }

    const idKategori =
      typeof idKategoriInput === "number"
        ? idKategoriInput
        : typeof idKategoriInput === "string" && idKategoriInput.trim() !== ""
          ? Number(idKategoriInput)
          : NaN;

    if (!Number.isInteger(idKategori) || idKategori <= 0) {
      return { ok: false, status: 400, pesan: "Kategori wajib dipilih" };
    }

    const kategoriAda = await KategoriEntity.ambilById(idKategori);
    if (!kategoriAda) {
      return { ok: false, status: 400, pesan: "Kategori wajib dipilih" };
    }

    const satuan =
      typeof satuanInput === "string" && satuanInput.trim() !== ""
        ? satuanInput.trim()
        : "pcs";

    const cekHarga = ProdukEntity.validasiHarga(hargaInput);
    if (!cekHarga.valid || cekHarga.nilai === undefined) {
      return {
        ok: false,
        status: 400,
        pesan: cekHarga.pesan ?? "Harga harus lebih dari 0",
      };
    }

    if (await ProdukEntity.cekNamaTerdaftar(namaProduk)) {
      return { ok: false, status: 409, pesan: "Produk sudah terdaftar" };
    }

    const gambar =
      typeof gambarInput === "string" && gambarInput.trim() !== ""
        ? gambarInput.trim()
        : null;

    try {
      const created = await ProdukEntity.simpan({
        namaProduk,
        idKategori,
        satuan,
        harga: cekHarga.nilai,
        gambar,
        statusAktif: true,
      });
      return {
        ok: true,
        status: 201,
        pesan: "Produk berhasil ditambahkan",
        produk: created,
      };
    } catch {
      return { ok: false, status: 500, pesan: "Produk gagal disimpan" };
    }
  }

  static async editProduk(
    idProdukInput,
    namaProdukInput,
    idKategoriInput,
    gambarInput = null,
    satuanInput = "pcs",
  ) {
    const idProduk = Number(idProdukInput);
    if (!Number.isInteger(idProduk) || idProduk <= 0) {
      return { ok: false, status: 400, pesan: "ID produk tidak valid" };
    }

    const existing = await ProdukEntity.ambilById(idProduk);
    if (!existing) {
      return { ok: false, status: 404, pesan: "Produk tidak ditemukan" };
    }

    const namaProduk =
      typeof namaProdukInput === "string" ? namaProdukInput.trim() : "";

    if (!namaProduk) {
      return { ok: false, status: 400, pesan: "Nama produk wajib diisi" };
    }

    const idKategori =
      typeof idKategoriInput === "number"
        ? idKategoriInput
        : typeof idKategoriInput === "string" && idKategoriInput.trim() !== ""
          ? Number(idKategoriInput)
          : NaN;

    if (!Number.isInteger(idKategori) || idKategori <= 0) {
      return { ok: false, status: 400, pesan: "Kategori wajib dipilih" };
    }

    const kategoriAda = await KategoriEntity.ambilById(idKategori);
    if (!kategoriAda) {
      return { ok: false, status: 400, pesan: "Kategori wajib dipilih" };
    }

    const satuan =
      typeof satuanInput === "string" && satuanInput.trim() !== ""
        ? satuanInput.trim()
        : "pcs";

    const semuaProduk = await ProdukEntity.ambilSemua(true);
    const namaBentrok = semuaProduk.some(
      (p) =>
        Number(p.idProduk) !== idProduk &&
        p.namaProduk.trim().toLowerCase() === namaProduk.toLowerCase(),
    );
    if (namaBentrok) {
      return {
        ok: false,
        status: 409,
        pesan: "Nama produk sudah digunakan produk lain",
      };
    }

    const gambar =
      typeof gambarInput === "string" && gambarInput.trim() !== ""
        ? gambarInput.trim()
        : null;

    try {
      const updated = await ProdukEntity.ubahDetail(idProduk, {
        namaProduk,
        idKategori,
        satuan,
        gambar,
      });
      if (!updated) {
        return {
          ok: false,
          status: 500,
          pesan: "Perubahan produk gagal disimpan",
        };
      }
      return {
        ok: true,
        status: 200,
        pesan: "Detail produk berhasil diperbarui",
        produk: updated,
      };
    } catch {
      return {
        ok: false,
        status: 500,
        pesan: "Perubahan produk gagal disimpan",
      };
    }
  }

  static async nonaktifkanProduk(idProduk) {
    const existing = await ProdukEntity.ambilById(idProduk);
    if (!existing) {
      return { ok: false, status: 404, pesan: "Produk tidak ditemukan" };
    }
    try {
      const updated = await ProdukEntity.nonaktifkan(idProduk);
      if (!updated) {
        return { ok: false, status: 500, pesan: "Produk gagal dinonaktifkan" };
      }
      return {
        ok: true,
        status: 200,
        pesan: "Produk dinonaktifkan",
        produk: updated,
      };
    } catch {
      return { ok: false, status: 500, pesan: "Produk gagal dinonaktifkan" };
    }
  }

  static async aktifkanProduk(idProduk) {
    const existing = await ProdukEntity.ambilById(idProduk);
    if (!existing) {
      return { ok: false, status: 404, pesan: "Produk tidak ditemukan" };
    }
    try {
      const updated = await ProdukEntity.aktifkan(idProduk);
      if (!updated) {
        return { ok: false, status: 500, pesan: "Produk gagal diaktifkan" };
      }
      return {
        ok: true,
        status: 200,
        pesan: "Produk berhasil diaktifkan kembali",
        produk: updated,
      };
    } catch {
      return { ok: false, status: 500, pesan: "Produk gagal diaktifkan" };
    }
  }
}
