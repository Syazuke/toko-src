import { asc, eq, sql } from "drizzle-orm";
import { hashPassword, sudahTerhash } from "../utils/password.js";
import { db } from "../db/index.js";
import { users } from "../db/schema.ts";

function mapUserRow(row) {
  return {
    idPengguna: row.id,
    email: row.email,
    username: row.username,
    peran: row.peran,
    statusAktif: row.statusAktif,
    dibuatOleh: row.dibuatOleh,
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

export class PenggunaEntity {
  static async ambilSemuaKaryawan() {
    try {
      const rows = await db
        .select()
        .from(users)
        .where(eq(users.peran, "karyawan"))
        .orderBy(asc(users.id));
      return rows.map(mapUserRow);
    } catch (error) {
      console.error("Database query ambilSemuaKaryawan failed:", error);
      throw new Error("Gagal memuat daftar akun karyawan.", { cause: error });
    }
  }

  static async ambilById(id) {
    try {
      const rows = await db
        .select()
        .from(users)
        .where(eq(users.id, id))
        .limit(1);
      return rows[0] ?? null;
    } catch (error) {
      console.error("Database query ambilById user failed:", error);
      throw new Error("Gagal mengambil data akun.", { cause: error });
    }
  }

  static async ambilByUsername(username) {
    try {
      const clean = String(username ?? "")
        .trim()
        .toLowerCase();
      const rows = await db
        .select()
        .from(users)
        .where(sql`LOWER(${users.username}) = ${clean}`)
        .limit(1);
      return rows[0] ?? null;
    } catch (error) {
      console.error("Database query ambilByUsername failed:", error);
      throw new Error("Gagal mengambil data akun.", { cause: error });
    }
  }

  static async cekEmailTerdaftar(email) {
    try {
      const clean = email.trim().toLowerCase();
      const rows = await db
        .select({ id: users.id })
        .from(users)
        .where(sql`lower(${users.email}) = ${clean}`)
        .limit(1);
      return rows.length > 0;
    } catch (error) {
      console.error("Database query cekEmailTerdaftar failed:", error);
      throw new Error("Gagal memeriksa email akun.", { cause: error });
    }
  }

  static async cekUsernameTerdaftar(username) {
    try {
      const clean = username.trim().toLowerCase();
      const rows = await db
        .select({ id: users.id })
        .from(users)
        .where(sql`lower(${users.username}) = ${clean}`)
        .limit(1);
      return rows.length > 0;
    } catch (error) {
      console.error("Database query cekUsernameTerdaftar failed:", error);
      throw new Error("Gagal memeriksa username akun.", { cause: error });
    }
  }

  static async simpanKaryawan({ email, username, password, dibuatOleh }) {
    try {
      const cleanEmail = email.trim().toLowerCase();
      const cleanUsername = username.trim();
      const hashedPassword = sudahTerhash(password)
        ? String(password)
        : await hashPassword(password);

      await db.insert(users).values({
        email: cleanEmail,
        username: cleanUsername,
        password: hashedPassword,
        peran: "karyawan",
        statusAktif: true,
        dibuatOleh,
      });

      const [created] = await db
        .select()
        .from(users)
        .where(eq(users.email, cleanEmail))
        .limit(1);

      return mapUserRow(created);
    } catch (error) {
      console.error("Database insert karyawan failed:", error);
      throw new Error("Akun karyawan gagal dibuat.", { cause: error });
    }
  }

  static async nonaktifkan(id) {
    try {
      await db
        .update(users)
        .set({ statusAktif: false, diperbaruiPada: new Date() })
        .where(eq(users.id, id));

      const updated = await this.ambilById(id);
      return Boolean(updated && updated.statusAktif === false);
    } catch (error) {
      console.error("Database nonaktifkan karyawan failed:", error);
      throw new Error("Akun karyawan gagal dinonaktifkan.", { cause: error });
    }
  }

  static async aktifkan(id) {
    try {
      await db
        .update(users)
        .set({ statusAktif: true, diperbaruiPada: new Date() })
        .where(eq(users.id, id));

      const updated = await this.ambilById(id);
      return Boolean(updated && updated.statusAktif === true);
    } catch (error) {
      console.error("Database aktifkan karyawan failed:", error);
      throw new Error("Akun karyawan gagal diaktifkan kembali.", {
        cause: error,
      });
    }
  }
}
