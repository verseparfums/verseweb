"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    const payload = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      totp: String(formData.get("totp") ?? ""),
    };

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setError("Credenciales invalidas o 2FA incorrecto.");
      setLoading(false);
      return;
    }

    router.push("/admin");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-md rounded-3xl border border-[#C8AD83]/40 bg-[#F6EFE5] p-8">
      <h1 className="font-serif text-4xl text-[#35151F]">Ingreso seguro</h1>
      <p className="mt-2 text-sm text-[#191313]/70">Panel privado de VERSÉ</p>

      <label className="mt-6 block text-sm text-[#191313]">Email</label>
      <input name="email" type="email" required className="mt-2 w-full rounded-xl border border-[#C8AD83] bg-white px-3 py-2 text-sm" />

      <label className="mt-4 block text-sm text-[#191313]">Contrasena</label>
      <input name="password" type="password" required className="mt-2 w-full rounded-xl border border-[#C8AD83] bg-white px-3 py-2 text-sm" />

      <label className="mt-4 block text-sm text-[#191313]">Codigo 2FA</label>
      <input name="totp" type="text" required className="mt-2 w-full rounded-xl border border-[#C8AD83] bg-white px-3 py-2 text-sm" />

      {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-xl bg-[#35151F] px-4 py-3 text-sm font-semibold text-[#F1E9DD] transition hover:opacity-90 disabled:opacity-70"
      >
        {loading ? "Validando..." : "Entrar"}
      </button>
    </form>
  );
}
