import { asc, eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { kategori, produk } from "../db/schema.ts";

export class KategoriEntity {
  static async ambilSemua() {
    try {
      const rows = await db
        .select({
          idKategori: kategori.idKategori,
          namaKategori: kategori.namaKategori,
          jumlahProduk: sql`CAST(COUNT(${produk.idProduk}) AS UNSIGNED)`,
        })
        .from(kategori)
        .leftJoin(produk, eq(kategori.idKategori, produk.idKategori))
        .groupBy(kategori.idKategori, kategori.namaKategori)
        .orderBy(asc(kategori.namaKategori));

      return rows.map((row) => ({
        ...row,
        jumlahProduk: Number(row.jumlahProduk ?? 0),
      }));
    } catch (error) {
      console.error("Database query ambilSemua kategori failed:", error);
      throw new Error("Gagal memuat daftar kategori.", { cause: error });
    }
  }

  static async ambilById(idKategori) {
    try {
      const rows = await db
        .select()
        .from(kategori)
        .where(eq(kategori.idKategori, idKategori))
        .limit(1);
      return rows[0] ?? null;
    } catch (error) {
      console.error("Database query ambilById kategori failed:", error);
      throw new Error("Gagal memeriksa kategori.", { cause: error });
    }
  }

  static async cekNamaTerdaftar(namaKategori, excludeId = null) {
    try {
      const clean = namaKategori.trim().toLowerCase();
      const rows = await db
        .select({ idKategori: kategori.idKategori })
        .from(kategori)
        .where(sql`LOWER(${kategori.namaKategori}) = ${clean}`)
        .limit(5);

      return rows.some((r) => r.idKategori !== excludeId);
    } catch (error) {
      console.error("Database query cekNamaTerdaftar kategori failed:", error);
      throw new Error("Gagal memeriksa nama kategori.", { cause: error });
    }
  }

  static async bisaDihapus(idKategori) {
    try {
      const rows = await db
        .select({ idProduk: produk.idProduk })
        .from(produk)
        .where(eq(produk.idKategori, idKategori))
        .limit(1);
      return rows.length === 0;
    } catch (error) {
      console.error("Database query bisaDihapus kategori failed:", error);
      throw new Error("Gagal memeriksa penggunaan kategori.", { cause: error });
    }
  }

  static async simpan(namaKategori) {
    try {
      const [result] = await db
        .insert(kategori)
        .values({ namaKategori: namaKategori.trim() });

      const created = await KategoriEntity.ambilById(Number(result.insertId));
      return { ...created, jumlahProduk: 0 };
    } catch (error) {
      console.error("Database insert kategori failed:", error);
      throw new Error("Kategori gagal disimpan.", { cause: error });
    }
  }

  static async ubahNama(idKategori, namaBaru) {
    try {
      const [result] = await db
        .update(kategori)
        .set({ namaKategori: namaBaru.trim() })
        .where(eq(kategori.idKategori, idKategori));

      if (result.affectedRows === 0) {
        return null;
      }
      return await KategoriEntity.ambilById(idKategori);
    } catch (error) {
      console.error("Database update kategori failed:", error);
      throw new Error("Kategori gagal diperbarui.", { cause: error });
    }
  }

  static async hapus(idKategori) {
    try {
      const [result] = await db
        .delete(kategori)
        .where(eq(kategori.idKategori, idKategori));
      return result.affectedRows > 0;
    } catch (error) {
      console.error("Database delete kategori failed:", error);
      throw new Error("Kategori gagal dihapus.", { cause: error });
    }
  }
}
