module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:events [external] (node:events, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:events", () => require("node:events"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/categories/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$KategoriController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/controllers/KategoriController.js [app-route] (ecmascript)");
;
;
const dynamic = 'force-dynamic';
async function GET() {
    try {
        const kategori = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$KategoriController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriController"].daftarKategori();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            kategori
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            pesan: error?.message || 'Gagal memuat kategori.'
        }, {
            status: 500
        });
    }
}
}),
"[project]/src/controllers/KategoriController.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KategoriController",
    ()=>KategoriController
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entities/KategoriEntity.js [app-route] (ecmascript)");
;
class KategoriController {
    static async daftarKategori() {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].ambilSemua();
    }
    static async tambahKategori(namaInput) {
        const nama = typeof namaInput === 'string' ? namaInput.trim() : '';
        if (!nama) {
            return {
                ok: false,
                status: 400,
                pesan: 'Nama kategori wajib diisi'
            };
        }
        if (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].cekNamaTerdaftar(nama)) {
            return {
                ok: false,
                status: 409,
                pesan: 'Nama kategori sudah digunakan'
            };
        }
        try {
            const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].simpan(nama);
            return {
                ok: true,
                status: 201,
                pesan: 'Kategori berhasil disimpan',
                kategori: created
            };
        } catch  {
            return {
                ok: false,
                status: 500,
                pesan: 'Kategori gagal disimpan'
            };
        }
    }
    static async ubahKategori(idKategori, namaBaruInput) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].ambilById(idKategori);
        if (!existing) {
            return {
                ok: false,
                status: 404,
                pesan: 'Kategori tidak ditemukan'
            };
        }
        const namaBaru = typeof namaBaruInput === 'string' ? namaBaruInput.trim() : '';
        if (!namaBaru) {
            return {
                ok: false,
                status: 400,
                pesan: 'Nama kategori wajib diisi'
            };
        }
        if (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].cekNamaTerdaftar(namaBaru, idKategori)) {
            return {
                ok: false,
                status: 409,
                pesan: 'Nama kategori sudah digunakan'
            };
        }
        try {
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].ubahNama(idKategori, namaBaru);
            if (!updated) {
                return {
                    ok: false,
                    status: 500,
                    pesan: 'Kategori gagal diperbarui'
                };
            }
            return {
                ok: true,
                status: 200,
                pesan: 'Kategori berhasil disimpan'
            };
        } catch  {
            return {
                ok: false,
                status: 500,
                pesan: 'Kategori gagal diperbarui'
            };
        }
    }
    static async hapusKategori(idKategori) {
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].ambilById(idKategori);
        if (!existing) {
            return {
                ok: false,
                status: 404,
                pesan: 'Kategori tidak ditemukan'
            };
        }
        if (!await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].bisaDihapus(idKategori)) {
            return {
                ok: false,
                status: 409,
                pesan: 'Kategori masih digunakan oleh produk'
            };
        }
        try {
            const deleted = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$KategoriEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["KategoriEntity"].hapus(idKategori);
            if (!deleted) {
                return {
                    ok: false,
                    status: 500,
                    pesan: 'Kategori gagal dihapus'
                };
            }
            return {
                ok: true,
                status: 200,
                pesan: 'Kategori berhasil dihapus'
            };
        } catch  {
            return {
                ok: false,
                status: 500,
                pesan: 'Kategori gagal dihapus'
            };
        }
    }
}
}),
"[project]/src/db/index.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createPool",
    ()=>createPool,
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql2$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql2/driver.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$mysql2$2f$promise__$5b$external$5d$__$28$mysql2$2f$promise$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mysql2$29$__ = __turbopack_context__.i("[externals]/mysql2/promise [external] (mysql2/promise, cjs, [project]/node_modules/mysql2)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-route] (ecmascript)");
;
;
;
const createPool = ()=>{
    if (!globalThis._mysqlPool) {
        globalThis._mysqlPool = __TURBOPACK__imported__module__$5b$externals$5d2f$mysql2$2f$promise__$5b$external$5d$__$28$mysql2$2f$promise$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mysql2$29$__["default"].createPool({
            host: process.env.SQL_HOST || "127.0.0.1",
            port: Number(process.env.SQL_PORT) || 3306,
            user: process.env.SQL_USER || "root",
            password: process.env.SQL_PASSWORD ?? "",
            database: process.env.SQL_DB_NAME,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }
    return globalThis._mysqlPool;
};
const pool = createPool();
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql2$2f$driver$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["drizzle"])(pool, {
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    mode: "default"
});
}),
"[project]/src/db/schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "kategori",
    ()=>kategori,
    "kategoriRelations",
    ()=>kategoriRelations,
    "produk",
    ()=>produk,
    "produkRelations",
    ()=>produkRelations,
    "users",
    ()=>users,
    "usersRelations",
    ()=>usersRelations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/relations.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/columns/boolean.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$decimal$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/columns/decimal.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/columns/int.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/columns/text.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/table.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/columns/timestamp.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/mysql-core/columns/varchar.js [app-route] (ecmascript)");
;
;
const users = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mysqlTable"])("users", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["int"])("id").autoincrement().primaryKey(),
    uid: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("uid", {
        length: 191
    }).unique(),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("email", {
        length: 191
    }).notNull().unique(),
    username: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("username", {
        length: 100
    }).notNull().unique(),
    password: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("password", {
        length: 255
    }).notNull(),
    peran: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("peran", {
        length: 50
    }).notNull().default("karyawan"),
    statusAktif: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boolean"])("status_aktif").notNull().default(true),
    dibuatOleh: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["int"])("dibuat_oleh"),
    dibuatPada: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("dibuat_pada").defaultNow().notNull(),
    diperbaruiPada: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("diperbarui_pada").defaultNow().onUpdateNow().notNull()
});
const kategori = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mysqlTable"])("kategori", {
    idKategori: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["int"])("id_kategori").autoincrement().primaryKey(),
    namaKategori: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("nama_kategori", {
        length: 100
    }).notNull().unique()
});
const produk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$table$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mysqlTable"])("produk", {
    idProduk: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["int"])("id_produk").autoincrement().primaryKey(),
    idKategori: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$int$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["int"])("id_kategori").notNull(),
    namaProduk: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("nama_produk", {
        length: 150
    }).notNull(),
    harga: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$decimal$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["decimal"])("harga", {
        precision: 12,
        scale: 2
    }).notNull(),
    satuan: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$varchar$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["varchar"])("satuan", {
        length: 30
    }).notNull().default("pcs"),
    gambar: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["longtext"])("gambar"),
    statusAktif: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$boolean$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["boolean"])("status_aktif").notNull().default(true),
    dibuatPada: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("dibuat_pada").defaultNow().notNull(),
    diperbaruiPada: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$mysql$2d$core$2f$columns$2f$timestamp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["timestamp"])("diperbarui_pada").defaultNow().onUpdateNow().notNull()
});
const usersRelations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["relations"])(users, ({ one })=>({
        pembuat: one(users, {
            fields: [
                users.dibuatOleh
            ],
            references: [
                users.id
            ]
        })
    }));
const kategoriRelations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["relations"])(kategori, ({ many })=>({
        produkList: many(produk)
    }));
const produkRelations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$relations$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["relations"])(produk, ({ one })=>({
        kategori: one(kategori, {
            fields: [
                produk.idKategori
            ],
            references: [
                kategori.idKategori
            ]
        })
    }));
}),
"[project]/src/entities/KategoriEntity.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KategoriEntity",
    ()=>KategoriEntity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-route] (ecmascript)");
;
;
;
class KategoriEntity {
    static async ambilSemua() {
        try {
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select({
                idKategori: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori,
                namaKategori: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].namaKategori,
                jumlahProduk: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`CAST(COUNT(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["produk"].idProduk}) AS UNSIGNED)`
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"]).leftJoin(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["produk"], (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["produk"].idKategori)).groupBy(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].namaKategori).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["asc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].namaKategori));
            return rows.map((row)=>({
                    ...row,
                    jumlahProduk: Number(row.jumlahProduk ?? 0)
                }));
        } catch (error) {
            console.error("Database query ambilSemua kategori failed:", error);
            throw new Error("Gagal memuat daftar kategori.", {
                cause: error
            });
        }
    }
    static async ambilById(idKategori) {
        try {
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori, idKategori)).limit(1);
            return rows[0] ?? null;
        } catch (error) {
            console.error("Database query ambilById kategori failed:", error);
            throw new Error("Gagal memeriksa kategori.", {
                cause: error
            });
        }
    }
    static async cekNamaTerdaftar(namaKategori, excludeId = null) {
        try {
            const clean = namaKategori.trim().toLowerCase();
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select({
                idKategori: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"]).where(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`LOWER(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].namaKategori}) = ${clean}`).limit(5);
            return rows.some((r)=>r.idKategori !== excludeId);
        } catch (error) {
            console.error("Database query cekNamaTerdaftar kategori failed:", error);
            throw new Error("Gagal memeriksa nama kategori.", {
                cause: error
            });
        }
    }
    static async bisaDihapus(idKategori) {
        try {
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select({
                idProduk: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["produk"].idProduk
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["produk"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["produk"].idKategori, idKategori)).limit(1);
            return rows.length === 0;
        } catch (error) {
            console.error("Database query bisaDihapus kategori failed:", error);
            throw new Error("Gagal memeriksa penggunaan kategori.", {
                cause: error
            });
        }
    }
    static async simpan(namaKategori) {
        try {
            const [result] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"]).values({
                namaKategori: namaKategori.trim()
            });
            const created = await KategoriEntity.ambilById(Number(result.insertId));
            return {
                ...created,
                jumlahProduk: 0
            };
        } catch (error) {
            console.error("Database insert kategori failed:", error);
            throw new Error("Kategori gagal disimpan.", {
                cause: error
            });
        }
    }
    static async ubahNama(idKategori, namaBaru) {
        try {
            const [result] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"]).set({
                namaKategori: namaBaru.trim()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori, idKategori));
            if (result.affectedRows === 0) {
                return null;
            }
            return await KategoriEntity.ambilById(idKategori);
        } catch (error) {
            console.error("Database update kategori failed:", error);
            throw new Error("Kategori gagal diperbarui.", {
                cause: error
            });
        }
    }
    static async hapus(idKategori) {
        try {
            const [result] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["kategori"].idKategori, idKategori));
            return result.affectedRows > 0;
        } catch (error) {
            console.error("Database delete kategori failed:", error);
            throw new Error("Kategori gagal dihapus.", {
                cause: error
            });
        }
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0bhdikvjo8h2h._.js.map