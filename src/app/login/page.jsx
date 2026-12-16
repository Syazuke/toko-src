"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HalamanLogin } from "../../components/HalamanLogin.jsx";
import { ToastBanner } from "../../components/ToastBanner.jsx";

const SESSION_STORAGE_KEY = "src_riska_token";

export default function LoginPage() {
  const router = useRouter();
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const isRedirectingRef = useRef(false);

  const showToast = useCallback((type, text) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), type, text });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isRedirectingRef.current) return;
    const savedToken = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (savedToken) {
      router.replace("/");
    }
  }, [router]);

  const handleLogin = async ({ username, password }) => {
    try {
      const response = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const res = await response.json();

      if (!response.ok || !res.ok || !res.pengguna || !res.token) {
        const pesanError = res.pesan || "Username atau password tidak sesuai.";
        showToast("error", pesanError);
        return {
          ok: false,
          pesan: pesanError,
        };
      }

      isRedirectingRef.current = true;
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, res.token);
      showToast(
        "success",
        `Login berhasil! Selamat datang, ${res.pengguna.username}`,
      );

      window.setTimeout(() => {
        router.push("/");
      }, 750);

      return { ok: true };
    } catch {
      const pesanKoneksi = "Gagal terhubung ke server. Coba lagi.";
      showToast("error", pesanKoneksi);
      return { ok: false, pesan: pesanKoneksi };
    }
  };

  return (
    <>
      <HalamanLogin onLogin={handleLogin} onBack={() => router.push("/")} />
      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
