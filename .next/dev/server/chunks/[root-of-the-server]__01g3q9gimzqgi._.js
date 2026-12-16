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
"[project]/src/app/api/manage/employees/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$AuthController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/controllers/AuthController.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$AkunController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/controllers/AkunController.js [app-route] (ecmascript)");
;
;
;
const dynamic = "force-dynamic";
async function GET(request) {
    try {
        const authHeader = request.headers.get("authorization");
        const check = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$AuthController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthController"].validasiSesi(authHeader, [
            "pemilik"
        ]);
        if (!check.valid) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                ok: false,
                pesan: check.pesan
            }, {
                status: check.status
            });
        }
        const karyawan = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$AkunController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AkunController"].daftarAkun();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true,
            karyawan
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            pesan: error?.message || "Gagal memuat daftar karyawan."
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const authHeader = request.headers.get("authorization");
        const check = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$AuthController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthController"].validasiSesi(authHeader, [
            "pemilik"
        ]);
        if (!check.valid || !check.sesi) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                ok: false,
                pesan: check.pesan
            }, {
                status: check.status
            });
        }
        const body = await request.json();
        const { email, username, password } = body ?? {};
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$controllers$2f$AkunController$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AkunController"].buatAkun(email, username, password, check.sesi.idPengguna);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result, {
            status: result.status
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            pesan: error?.message || "Akun karyawan gagal dibuat."
        }, {
            status: 500
        });
    }
}
}),
"[project]/src/controllers/AkunController.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AkunController",
    ()=>AkunController
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entities/PenggunaEntity.js [app-route] (ecmascript)");
;
class AkunController {
    static async daftarAkun() {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].ambilSemuaKaryawan();
    }
    static async buatAkun(emailInput, usernameInput, passwordInput, dibuatOleh) {
        const email = typeof emailInput === "string" ? emailInput.trim().toLowerCase() : "";
        const username = typeof usernameInput === "string" ? usernameInput.trim() : "";
        const password = typeof passwordInput === "string" ? passwordInput : "";
        if (!email || !username || !password.trim()) {
            return {
                ok: false,
                status: 400,
                pesan: "Email, username, dan password wajib diisi"
            };
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return {
                ok: false,
                status: 400,
                pesan: "Format email tidak valid"
            };
        }
        if (username.length < 3 || /\s/.test(username)) {
            return {
                ok: false,
                status: 400,
                pesan: "Username minimal 3 karakter dan tidak boleh mengandung spasi"
            };
        }
        if (password.trim().length < 6) {
            return {
                ok: false,
                status: 400,
                pesan: "Password minimal 6 karakter"
            };
        }
        if (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].cekEmailTerdaftar(email)) {
            return {
                ok: false,
                status: 409,
                pesan: "Email sudah terdaftar"
            };
        }
        if (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].cekUsernameTerdaftar(username)) {
            return {
                ok: false,
                status: 409,
                pesan: "Username tidak tersedia"
            };
        }
        try {
            const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].simpanKaryawan({
                email,
                username,
                password,
                dibuatOleh
            });
            return {
                ok: true,
                status: 201,
                pesan: "Akun karyawan berhasil dibuat",
                akun: created
            };
        } catch (error) {
            console.error("Gagal menyimpan akun karyawan:", error);
            return {
                ok: false,
                status: 500,
                pesan: "Akun karyawan gagal dibuat"
            };
        }
    }
    static async nonaktifkanAkun(idPengguna) {
        const target = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].ambilById(idPengguna);
        if (!target || target.peran !== "karyawan") {
            return {
                ok: false,
                status: 404,
                pesan: "Akun karyawan tidak ditemukan"
            };
        }
        try {
            const ok = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].nonaktifkan(idPengguna);
            if (!ok) {
                return {
                    ok: false,
                    status: 500,
                    pesan: "Akun karyawan gagal dinonaktifkan"
                };
            }
            return {
                ok: true,
                status: 200,
                pesan: "Akun karyawan berhasil dinonaktifkan"
            };
        } catch  {
            return {
                ok: false,
                status: 500,
                pesan: "Akun karyawan gagal dinonaktifkan"
            };
        }
    }
    static async aktifkanAkun(idPengguna) {
        const target = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].ambilById(idPengguna);
        if (!target || target.peran !== "karyawan") {
            return {
                ok: false,
                status: 404,
                pesan: "Akun karyawan tidak ditemukan"
            };
        }
        try {
            const ok = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].aktifkan(idPengguna);
            if (!ok) {
                return {
                    ok: false,
                    status: 500,
                    pesan: "Akun karyawan gagal diaktifkan"
                };
            }
            return {
                ok: true,
                status: 200,
                pesan: "Akun karyawan berhasil diaktifkan kembali"
            };
        } catch  {
            return {
                ok: false,
                status: 500,
                pesan: "Akun karyawan gagal diaktifkan"
            };
        }
    }
}
}),
"[project]/src/controllers/AuthController.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthController",
    ()=>AuthController
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/entities/PenggunaEntity.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$password$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/password.js [app-route] (ecmascript)");
;
;
;
const SECRET_KEY = process.env.AUTH_SECRET;
if (!SECRET_KEY || SECRET_KEY.trim().length < 32) {
    throw new Error("Konfigurasi fatal: AUTH_SECRET wajib diatur di .env (minimal 32 karakter).");
}
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // Masa berlaku token: 8 jam
function buatTokenSesi(payload) {
    const fullPayload = {
        ...payload,
        iat: Date.now(),
        exp: Date.now() + TOKEN_TTL_MS
    };
    const data = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
    const sig = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", SECRET_KEY).update(data).digest("base64url");
    return `${data}.${sig}`;
}
function bacaTokenSesi(token) {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [data, sig] = parts;
    const expectedSig = __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].createHmac("sha256", SECRET_KEY).update(data).digest("base64url");
    const sigBuf = Buffer.from(sig, "utf8");
    const expectedBuf = Buffer.from(expectedSig, "utf8");
    if (sigBuf.length !== expectedBuf.length || !__TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["default"].timingSafeEqual(sigBuf, expectedBuf)) {
        return null;
    }
    try {
        const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
        if (!parsed.exp || Date.now() > parsed.exp) {
            return null; // Token sudah kedaluwarsa
        }
        return parsed;
    } catch  {
        return null;
    }
}
class AuthController {
    static async loginDenganPassword(username, password) {
        const cleanUser = String(username || "").trim().toLowerCase();
        const cleanPass = String(password || "");
        if (!cleanUser || !cleanPass) {
            return {
                ok: false,
                status: 400,
                pesan: "Username dan password wajib diisi."
            };
        }
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].ambilByUsername(cleanUser);
        if (!user) {
            return {
                ok: false,
                status: 401,
                pesan: "Username atau password salah."
            };
        }
        const passwordCocok = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$password$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cocokPassword"])(cleanPass, user.password);
        if (!passwordCocok) {
            return {
                ok: false,
                status: 401,
                pesan: "Username atau password salah."
            };
        }
        if (!user.statusAktif) {
            return {
                ok: false,
                status: 403,
                pesan: "Akun Anda sedang dinonaktifkan."
            };
        }
        const sesi = {
            idPengguna: user.id,
            uid: user.uid ?? `local-${user.id}`,
            email: user.email,
            username: user.username,
            peran: user.peran
        };
        const token = buatTokenSesi(sesi);
        return {
            ok: true,
            status: 200,
            pesan: "Login berhasil",
            token,
            pengguna: sesi
        };
    }
    static async validasiSesi(authHeader, requiredRoles = null) {
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return {
                valid: false,
                status: 401,
                pesan: "Sesi tidak valid. Silakan login kembali."
            };
        }
        const token = authHeader.slice(7).trim();
        if (!token) {
            return {
                valid: false,
                status: 401,
                pesan: "Token autentikasi kosong."
            };
        }
        const decoded = bacaTokenSesi(token);
        if (!decoded?.idPengguna) {
            return {
                valid: false,
                status: 401,
                pesan: "Sesi berakhir atau token tidak valid."
            };
        }
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$entities$2f$PenggunaEntity$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PenggunaEntity"].ambilById(decoded.idPengguna);
        if (!user) {
            return {
                valid: false,
                status: 401,
                pesan: "Akun tidak ditemukan."
            };
        }
        if (!user.statusAktif) {
            return {
                valid: false,
                status: 403,
                pesan: "Akun Anda telah dinonaktifkan."
            };
        }
        if (requiredRoles && !requiredRoles.includes(user.peran)) {
            return {
                valid: false,
                status: 403,
                pesan: "Akses ditolak untuk peran ini."
            };
        }
        return {
            valid: true,
            status: 200,
            sesi: {
                idPengguna: user.id,
                uid: user.uid ?? `local-${user.id}`,
                email: user.email,
                username: user.username,
                peran: user.peran
            }
        };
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
"[project]/src/entities/PenggunaEntity.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PenggunaEntity",
    ()=>PenggunaEntity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$password$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/password.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-route] (ecmascript)");
;
;
;
;
function mapUserRow(row) {
    return {
        idPengguna: row.id,
        email: row.email,
        username: row.username,
        peran: row.peran,
        statusAktif: row.statusAktif,
        dibuatOleh: row.dibuatOleh,
        dibuatPada: row.dibuatPada instanceof Date ? row.dibuatPada.toISOString() : String(row.dibuatPada),
        diperbaruiPada: row.diperbaruiPada instanceof Date ? row.diperbaruiPada.toISOString() : String(row.diperbaruiPada)
    };
}
class PenggunaEntity {
    static async ambilSemuaKaryawan() {
        try {
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].peran, "karyawan")).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["asc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].id));
            return rows.map(mapUserRow);
        } catch (error) {
            console.error("Database query ambilSemuaKaryawan failed:", error);
            throw new Error("Gagal memuat daftar akun karyawan.", {
                cause: error
            });
        }
    }
    static async ambilById(id) {
        try {
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].id, id)).limit(1);
            return rows[0] ?? null;
        } catch (error) {
            console.error("Database query ambilById user failed:", error);
            throw new Error("Gagal mengambil data akun.", {
                cause: error
            });
        }
    }
    static async ambilByUsername(username) {
        try {
            const clean = String(username ?? "").trim().toLowerCase();
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).where(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`LOWER(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].username}) = ${clean}`).limit(1);
            return rows[0] ?? null;
        } catch (error) {
            console.error("Database query ambilByUsername failed:", error);
            throw new Error("Gagal mengambil data akun.", {
                cause: error
            });
        }
    }
    static async cekEmailTerdaftar(email) {
        try {
            const clean = email.trim().toLowerCase();
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select({
                id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].id
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).where(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`lower(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].email}) = ${clean}`).limit(1);
            return rows.length > 0;
        } catch (error) {
            console.error("Database query cekEmailTerdaftar failed:", error);
            throw new Error("Gagal memeriksa email akun.", {
                cause: error
            });
        }
    }
    static async cekUsernameTerdaftar(username) {
        try {
            const clean = username.trim().toLowerCase();
            const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select({
                id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].id
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).where(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sql"]`lower(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].username}) = ${clean}`).limit(1);
            return rows.length > 0;
        } catch (error) {
            console.error("Database query cekUsernameTerdaftar failed:", error);
            throw new Error("Gagal memeriksa username akun.", {
                cause: error
            });
        }
    }
    static async simpanKaryawan({ email, username, password, dibuatOleh }) {
        try {
            const cleanEmail = email.trim().toLowerCase();
            const cleanUsername = username.trim();
            const hashedPassword = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$password$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sudahTerhash"])(password) ? String(password) : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$password$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hashPassword"])(password);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).values({
                email: cleanEmail,
                username: cleanUsername,
                password: hashedPassword,
                peran: "karyawan",
                statusAktif: true,
                dibuatOleh
            });
            const [created] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].email, cleanEmail)).limit(1);
            return mapUserRow(created);
        } catch (error) {
            console.error("Database insert karyawan failed:", error);
            throw new Error("Akun karyawan gagal dibuat.", {
                cause: error
            });
        }
    }
    static async nonaktifkan(id) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).set({
                statusAktif: false,
                diperbaruiPada: new Date()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].id, id));
            const updated = await this.ambilById(id);
            return Boolean(updated && updated.statusAktif === false);
        } catch (error) {
            console.error("Database nonaktifkan karyawan failed:", error);
            throw new Error("Akun karyawan gagal dinonaktifkan.", {
                cause: error
            });
        }
    }
    static async aktifkan(id) {
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"]).set({
                statusAktif: true,
                diperbaruiPada: new Date()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["users"].id, id));
            const updated = await this.ambilById(id);
            return Boolean(updated && updated.statusAktif === true);
        } catch (error) {
            console.error("Database aktifkan karyawan failed:", error);
            throw new Error("Akun karyawan gagal diaktifkan kembali.", {
                cause: error
            });
        }
    }
}
}),
"[project]/src/utils/password.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cocokPassword",
    ()=>cocokPassword,
    "hashPassword",
    ()=>hashPassword,
    "sudahTerhash",
    ()=>sudahTerhash
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/bcryptjs/index.js [app-route] (ecmascript)");
;
const BCRYPT_PREFIX_REGEX = /^\$2[aby]\$\d{2}\$/;
const sudahTerhash = (teks)=>BCRYPT_PREFIX_REGEX.test(String(teks ?? ""));
async function hashPassword(plainPassword) {
    return await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].hash(String(plainPassword), 10);
}
async function cocokPassword(plainPassword, hash) {
    return sudahTerhash(hash) ? await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compare(String(plainPassword), hash) : false;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__01g3q9gimzqgi._.js.map