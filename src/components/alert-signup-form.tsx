"use client";

import { FormEvent, useState } from "react";

type SubmitState =
  | { status: "idle"; message: string }
  | { status: "loading"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialState: SubmitState = {
  status: "idle",
  message: "Spam değil, gerçekten düşen rotaları göndereceğiz.",
};

export function AlertSignupForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>(initialState);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = email.trim();

    if (!value) {
      setState({
        status: "error",
        message: "Önce e-posta adresini yazman gerekiyor.",
      });
      return;
    }

    setState({
      status: "loading",
      message: "Kaydın oluşturuluyor...",
    });

    try {
      const response = await fetch("/api/alerts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: value,
          locale: "tr",
          source: "homepage",
        }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Kayıt sırasında bir hata oluştu.");
      }

      setState({
        status: "success",
        message: payload.message ?? "Radar listesine eklendin.",
      });
      setEmail("");
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Kayıt sırasında bir hata oluştu.",
      });
    }
  }

  return (
    <form className="grid gap-3 sm:min-w-[320px]" onSubmit={onSubmit}>
      <input
        className="rounded-[22px] border border-white/12 bg-white/10 px-5 py-4 text-base text-white placeholder:text-white/38 outline-none transition focus:border-white/35"
        placeholder="E-posta adresin"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button
        className="rounded-[22px] border border-white/16 bg-[rgba(247,248,250,0.94)] px-5 py-4 text-base font-semibold text-[var(--ink)] shadow-[0_14px_36px_rgba(7,12,18,0.14)] transition duration-200 hover:bg-white disabled:opacity-70"
        disabled={state.status === "loading"}
        type="submit"
      >
        {state.status === "loading" ? "Kaydediliyor..." : "Radar listesine katıl"}
      </button>
      <p
        className={`text-sm ${
          state.status === "error"
            ? "text-[#ffd3d3]"
            : state.status === "success"
              ? "text-[#c8ffd9]"
              : "text-white/55"
        }`}
      >
        {state.message}
      </p>
    </form>
  );
}
