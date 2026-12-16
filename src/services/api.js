async function requestJson(url, options = {}, token = null) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { ...options, headers });
  const json = await res.json();
  return json;
}

export const api = {
  ambilDaftarHargaPublik(q = "", categoryId = 0) {
    const params = new URLSearchParams();
    if (q.trim()) {
      params.set("q", q.trim());
    }
    if (categoryId > 0) {
      params.set("category", String(categoryId));
    }
    const qs = params.toString();
    return requestJson(`/api/products${qs ? `?${qs}` : ""}`);
  },

  ambilKategoriPublik() {
    return requestJson("/api/categories");
  },

  verifikasiSesi(token) {
    return requestJson("/api/auth/session", { method: "POST" }, token);
  },

  ambilDaftarProdukKelola(token) {
    return requestJson("/api/manage/products", {}, token);
  },

  perbaruiHarga(token, idProduk, harga) {
    return requestJson(
      `/api/manage/products/${idProduk}/price`,
      {
        method: "PATCH",
        body: JSON.stringify({ harga }),
      },
      token,
    );
  },

  async tambahProduk(token, payload) {
    const res = await fetch("/api/manage/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        namaProduk: payload.namaProduk,
        idKategori: Number(payload.idKategori),
        satuan: payload.satuan || "pcs",
        harga: payload.harga,
        gambar: payload.gambar ?? null,
      }),
    });
    return await res.json();
  },

  nonaktifkanProduk(token, idProduk) {
    return requestJson(
      `/api/manage/products/${idProduk}/deactivate`,
      { method: "PATCH" },
      token,
    );
  },

  aktifkanProduk(token, idProduk) {
    return requestJson(
      `/api/manage/products/${idProduk}/activate`,
      { method: "PATCH" },
      token,
    );
  },

  tambahKategori(token, namaKategori) {
    return requestJson(
      "/api/manage/categories",
      {
        method: "POST",
        body: JSON.stringify({ namaKategori }),
      },
      token,
    );
  },

  ubahKategori(token, idKategori, namaKategori) {
    return requestJson(
      `/api/manage/categories/${idKategori}`,
      {
        method: "PUT",
        body: JSON.stringify({ namaKategori }),
      },
      token,
    );
  },

  hapusKategori(token, idKategori) {
    return requestJson(
      `/api/manage/categories/${idKategori}`,
      { method: "DELETE" },
      token,
    );
  },

  ambilDaftarKaryawan(token) {
    return requestJson("/api/manage/employees", {}, token);
  },

  buatAkunKaryawan(token, email, username, password) {
    return requestJson(
      "/api/manage/employees",
      {
        method: "POST",
        body: JSON.stringify({ email, username, password }),
      },
      token,
    );
  },

  nonaktifkanKaryawan(token, idPengguna) {
    return requestJson(
      `/api/manage/employees/${idPengguna}/deactivate`,
      { method: "PATCH" },
      token,
    );
  },

  aktifkanKaryawan(token, idPengguna) {
    return requestJson(
      `/api/manage/employees/${idPengguna}/activate`,
      { method: "PATCH" },
      token,
    );
  },
};
