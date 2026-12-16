import { and, asc, eq, like, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { kategori, produk } from "../db/schema.ts";

function mapProdukRow(row) {
  return {
    idProduk: row.idProduk,
    idKategori: row.idKategori,
    namaKategori: row.namaKategori ?? "Lainnya",
    namaProduk: row.namaProduk,
    harga: Number(row.harga),
    satuan: row.satuan ?? "pcs",
    gambar: row.gambar ?? null,
    statusAktif: Boolean(row.statusAktif),
    dibuatPada:
      row.dibuatPada instanceof Date
        ? row.dibuatPada.toISOString()
        : String(row.dibuatPada),
    diperbaruiPada:
      row.diperbaruiPada instanceof Date
        ? row.diperbaruiPada.toISOString()
        : String(row.diperbaruiPada),
  };
}

export class ProdukEntity {
  static validasiHarga(harga) {
    if (harga === "" || harga === null || harga === undefined) {
      return { valid: false, pesan: "Harga harus berupa angka" };
    }
    const parsed = typeof harga === "number" ? harga : Number(harga);
    if (!Number.isFinite(parsed)) {
      return { valid: false, pesan: "Harga harus berupa angka" };
    }
    if (parsed <= 0) {
      return { valid: false, pesan: "Harga harus lebih dari 0" };
    }
    return { valid: true, nilai: Math.round(parsed * 100) / 100 };
  }

  static async ambilSemuaAktif({ keyword = "", idKategori = 0 } = {}) {
    try {
      const conditions = [eq(produk.statusAktif, true)];
      if (idKategori > 0) {
        conditions.push(eq(produk.idKategori, idKategori));
      }
      if (keyword.trim()) {
        conditions.push(like(produk.namaProduk, `%${keyword.trim()}%`));
      }

      const rows = await db
        .select({
          idProduk: produk.idProduk,
          idKategori: produk.idKategori,
          namaKategori: kategori.namaKategori,
          namaProduk: produk.namaProduk,
          harga: produk.harga,
          satuan: produk.satuan,
          gambar: produk.gambar,
          statusAktif: produk.statusAktif,
          dibuatPada: produk.dibuatPada,
          diperbaruiPada: produk.diperbaruiPada,
        })
        .from(produk)
        .innerJoin(kategori, eq(produk.idKategori, kategori.idKategori))
        .where(and(...conditions))
        .orderBy(asc(produk.namaProduk));

      return rows.map(mapProdukRow);
    } catch (error) {
      console.error("Database query ambilSemuaAktif failed:", error);
      throw new Error("Daftar produk gagal dimuat.", { cause: error });
    }
  }

  static async ambilSemua(includeInactive = true) {
    try {
      const query = db
        .select({
          idProduk: produk.idProduk,
          idKategori: produk.idKategori,
          namaKategori: kategori.namaKategori,
          namaProduk: produk.namaProduk,
          harga: produk.harga,
          satuan: produk.satuan,
          gambar: produk.gambar,
          statusAktif: produk.statusAktif,
          dibuatPada: produk.dibuatPada,
          diperbaruiPada: produk.diperbaruiPada,
        })
        .from(produk)
        .innerJoin(kategori, eq(produk.idKategori, kategori.idKategori));

      const rows = includeInactive
        ? await query.orderBy(asc(produk.namaProduk))
        : await query
            .where(eq(produk.statusAktif, true))
            .orderBy(asc(produk.namaProduk));

      return rows.map(mapProdukRow);
    } catch (error) {
      console.error("Database query ambilSemua produk failed:", error);
      throw new Error("Gagal memuat data produk.", { cause: error });
    }
  }

  static async ambilById(idProduk) {
    try {
      const rows = await db
        .select({
          idProduk: produk.idProduk,
          idKategori: produk.idKategori,
          namaKategori: kategori.namaKategori,
          namaProduk: produk.namaProduk,
          harga: produk.harga,
          satuan: produk.satuan,
          gambar: produk.gambar,
          statusAktif: produk.statusAktif,
          dibuatPada: produk.dibuatPada,
          diperbaruiPada: produk.diperbaruiPada,
        })
        .from(produk)
        .innerJoin(kategori, eq(produk.idKategori, kategori.idKategori))
        .where(eq(produk.idProduk, idProduk))
        .limit(1);

      return rows[0] ? mapProdukRow(rows[0]) : null;
    } catch (error) {
      console.error("Database query ambilById produk failed:", error);
      throw new Error("Gagal mengambil detail produk.", { cause: error });
    }
  }

  static async cekNamaTerdaftar(namaProduk) {
    try {
      const clean = namaProduk.trim().toLowerCase();
      const rows = await db
        .select({ idProduk: produk.idProduk })
        .from(produk)
        .where(sql`LOWER(${produk.namaProduk}) = ${clean}`)
        .limit(1);
      return rows.length > 0;
    } catch (error) {
      console.error("Database query cekNamaTerdaftar failed:", error);
      throw new Error("Gagal memeriksa nama produk.", { cause: error });
    }
  }

  static async simpan({
    namaProduk,
    idKategori,
    satuan = "pcs",
    harga,
    gambar = null,
    statusAktif = true,
  }) {
    try {
      const [result] = await db.insert(produk).values({
        namaProduk: namaProduk.trim(),
        idKategori,
        satuan: String(satuan || "pcs").trim(),
        harga: String(harga),
        gambar: gambar ? String(gambar).trim() : null,
        statusAktif,
      });

      return await ProdukEntity.ambilById(Number(result.insertId));
    } catch (error) {
      console.error("Database insert produk failed:", error);
      throw new Error("Produk gagal disimpan.", { cause: error });
    }
  }

  static async ubahDetail(
    idProduk,
    { namaProduk, idKategori, satuan = "pcs", gambar = null },
  ) {
    try {
      const [result] = await db
        .update(produk)
        .set({
          namaProduk: namaProduk.trim(),
          idKategori,
          satuan: String(satuan || "pcs").trim(),
          gambar: gambar ? String(gambar).trim() : null,
          diperbaruiPada: new Date(),
        })
        .where(eq(produk.idProduk, idProduk));

      if (result.affectedRows === 0) return null;
      return await ProdukEntity.ambilById(idProduk);
    } catch (error) {
      console.error("Database update detail produk failed:", error);
      throw new Error("Perubahan produk gagal disimpan.", { cause: error });
    }
  }

  static async ubahHarga(idProduk, hargaBaru) {
    try {
      const [result] = await db
        .update(produk)
        .set({
          harga: String(hargaBaru),
          diperbaruiPada: new Date(),
        })
        .where(eq(produk.idProduk, idProduk));

      if (result.affectedRows === 0) return null;
      return await ProdukEntity.ambilById(idProduk);
    } catch (error) {
      console.error("Database update harga failed:", error);
      throw new Error("Perubahan belum berhasil disimpan.", { cause: error });
    }
  }

  static async nonaktifkan(idProduk) {
    try {
      const [result] = await db
        .update(produk)
        .set({
          statusAktif: false,
          diperbaruiPada: new Date(),
        })
        .where(eq(produk.idProduk, idProduk));

      if (result.affectedRows === 0) return null;
      return await ProdukEntity.ambilById(idProduk);
    } catch (error) {
      console.error("Database nonaktifkan produk failed:", error);
      throw new Error("Produk gagal dinonaktifkan.", { cause: error });
    }
  }

  static async aktifkan(idProduk) {
    try {
      const [result] = await db
        .update(produk)
        .set({
          statusAktif: true,
          diperbaruiPada: new Date(),
        })
        .where(eq(produk.idProduk, idProduk));

      if (result.affectedRows === 0) return null;
      return await ProdukEntity.ambilById(idProduk);
    } catch (error) {
      console.error("Database aktifkan produk failed:", error);
      throw new Error("Produk gagal diaktifkan kembali.", { cause: error });
    }
  }
}
