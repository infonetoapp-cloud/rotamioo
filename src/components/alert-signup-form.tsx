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

export function AlertSignupForm({
  variant = "light",
}: {
  variant?: "light" | "dark" | "inline" | "inline-dark";
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>(initialState);
  const isInlineDark = variant === "inline-dark";
  const isDark = variant === "dark" || isInlineDark;
  const isInline = variant === "inline" || isInlineDark;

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
        message: error instanceof Error ? error.message : "Kayıt sırasında bir hata oluştu.",
      });
    }
  }

  return (
    <form
      className={
        isInline
          ? "grid gap-3 sm:min-w-[420px] sm:max-w-[560px] sm:grid-cols-[1fr_auto]"
          : "grid gap-3 sm:min-w-[320px] sm:max-w-[420px]"
      }
      onSubmit={onSubmit}
    >
      <input
        className={
          isDark
            ? isInlineDark
              ? "rounded-[22px] border border-white/12 bg-white px-5 py-4 text-base text-[var(--ink)] placeholder:text-[rgba(20,32,43,0.42)] outline-none transition focus:border-white/35"
              : "rounded-[22px] border border-white/12 bg-white/10 px-5 py-4 text-base text-white placeholder:text-white/38 outline-none transition focus:border-white/35"
            : isInline
              ? "rounded-[22px] border border-[var(--line)] bg-white px-5 py-4 text-base text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--ink)]/18"
              : "rounded-[22px] border border-[var(--line)] bg-[var(--sand-light)] px-5 py-4 text-base text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--ink)]/18 focus:bg-white"
        }
        placeholder="E-posta adresin"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button
        className={
          isDark
            ? isInlineDark
              ? "rounded-[22px] border border-white/14 bg-white/8 px-6 py-4 text-base font-semibold text-white shadow-[0_14px_36px_rgba(7,12,18,0.14)] backdrop-blur-sm transition duration-200 hover:bg-white/14 disabled:opacity-70"
              : "rounded-[22px] border border-white/16 bg-[rgba(247,248,250,0.94)] px-5 py-4 text-base font-semibold text-[var(--ink)] shadow-[0_14px_36px_rgba(7,12,18,0.14)] transition duration-200 hover:bg-white disabled:opacity-70"
            : isInline
              ? "rounded-[22px] border border-[var(--ink)] bg-[var(--ink)] px-6 py-4 text-base font-semibold text-white transition duration-200 hover:bg-[rgba(20,32,43,0.92)] disabled:opacity-70"
              : "rounded-[22px] border border-[var(--ink)] bg-[var(--ink)] px-5 py-4 text-base font-semibold text-white shadow-[0_14px_36px_rgba(7,12,18,0.08)] transition duration-200 hover:bg-[rgba(20,32,43,0.92)] disabled:opacity-70"
        }
        disabled={state.status === "loading"}
        type="submit"
      >
        {state.status === "loading" ? "Kaydediliyor..." : "Radar listesine katıl"}
      </button>
      <p
        className={`text-sm ${
          state.status === "error"
            ? isDark
              ? "text-[#ffd3d3]"
              : "text-[#9e2f2f]"
            : state.status === "success"
              ? isDark
                ? "text-[#c8ffd9]"
                : "text-[#1f7a46]"
              : isDark
                ? "text-white/55"
                : "text-[var(--muted)]"
        } ${isInline ? "sm:col-span-2" : ""}`}
      >
        {state.message}
      </p>
    </form>
  );
}
