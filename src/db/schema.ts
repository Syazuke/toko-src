import { relations, sql } from "drizzle-orm";
import {
  boolean,
  check,
  decimal,
  int,
  longtext,
  mysqlTable,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  uid: varchar("uid", { length: 191 }).unique(),
  email: varchar("email", { length: 191 }).notNull().unique(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  peran: varchar("peran", { length: 50 }).notNull().default("karyawan"),
  statusAktif: boolean("status_aktif").notNull().default(true),
  dibuatOleh: int("dibuat_oleh"),
  dibuatPada: timestamp("dibuat_pada").defaultNow().notNull(),
  diperbaruiPada: timestamp("diperbarui_pada")
    .defaultNow()
    .onUpdateNow()
    .notNull(),
});

export const kategori = mysqlTable("kategori", {
  idKategori: int("id_kategori").autoincrement().primaryKey(),
  namaKategori: varchar("nama_kategori", { length: 100 }).notNull().unique(),
});

export const produk = mysqlTable("produk", {
  idProduk: int("id_produk").autoincrement().primaryKey(),
  idKategori: int("id_kategori").notNull(),
  namaProduk: varchar("nama_produk", { length: 150 }).notNull(),
  harga: decimal("harga", { precision: 12, scale: 2 }).notNull(),
  satuan: varchar("satuan", { length: 30 }).notNull().default("pcs"),
  gambar: longtext("gambar"),
  statusAktif: boolean("status_aktif").notNull().default(true),
  dibuatPada: timestamp("dibuat_pada").defaultNow().notNull(),
  diperbaruiPada: timestamp("diperbarui_pada")
    .defaultNow()
    .onUpdateNow()
    .notNull(),
});

export const usersRelations = relations(users, ({ one }) => ({
  pembuat: one(users, {
    fields: [users.dibuatOleh],
    references: [users.id],
  }),
}));

export const kategoriRelations = relations(kategori, ({ many }) => ({
  produkList: many(produk),
}));

export const produkRelations = relations(produk, ({ one }) => ({
  kategori: one(kategori, {
    fields: [produk.idKategori],
    references: [kategori.idKategori],
  }),
}));
