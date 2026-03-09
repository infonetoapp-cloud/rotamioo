"use client";

import { ArrowRightLeft, Coins, Landmark, LoaderCircle } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { FxSnapshot } from "@/lib/fx-rates";

export interface GuideMoney {
  currency: string;
  amount?: number;
  min?: number;
  max?: number;
}

export interface GuideCurrencyConfig {
  baseCurrency: string;
  baseLabel: string;
  countryLabel: string;
  defaultTargets: string[];
  quickAmounts: number[];
  sourceLabel: string;
  sourceUrl: string;
  initialSnapshot: FxSnapshot | null;
  storageKey: string;
}

interface GuideCurrencyContextValue {
  config: GuideCurrencyConfig;
  snapshot: FxSnapshot | null;
  selectedCurrency: string;
  setSelectedCurrency: (code: string) => void;
  status: "ready" | "loading" | "error";
}

const GuideCurrencyContext = createContext<GuideCurrencyContextValue | null>(null);

function getStoredTarget(storageKey: string) {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function setStoredTarget(storageKey: string, targetCurrency: string) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, targetCurrency);
  } catch {
    // Ignore storage failures in private browsing / disabled storage scenarios.
  }
}

function getInitialTargetCurrency({
  defaultTargets,
  snapshot,
  storageKey,
}: {
  defaultTargets: string[];
  snapshot: FxSnapshot | null;
  storageKey: string;
}) {
  const availableCodes = new Set(snapshot?.availableTargets.map((item) => item.code) ?? []);
  const storedTarget = getStoredTarget(storageKey);

  if (storedTarget && availableCodes.has(storedTarget)) {
    return storedTarget;
  }

  const preferredDefaults = ["TRY", ...defaultTargets];

  for (const candidate of preferredDefaults) {
    if (availableCodes.has(candidate)) {
      return candidate;
    }
  }

  return snapshot?.availableTargets[0]?.code ?? defaultTargets[0] ?? "USD";
}

export function GuideCurrencyProvider({
  config,
  children,
}: {
  config: GuideCurrencyConfig;
  children: ReactNode;
}) {
  const [snapshot, setSnapshot] = useState<FxSnapshot | null>(config.initialSnapshot);
  const [status, setStatus] = useState<"ready" | "loading" | "error">(
    config.initialSnapshot ? "ready" : "loading",
  );
  const [selectedCurrency, setSelectedCurrencyState] = useState(() =>
    getInitialTargetCurrency({
      defaultTargets: config.defaultTargets,
      snapshot: config.initialSnapshot,
      storageKey: config.storageKey,
    }),
  );

  useEffect(() => {
    let cancelled = false;

    async function refreshSnapshot() {
      setStatus((current) => (current === "ready" ? current : "loading"));

      try {
        const response = await fetch(`/api/fx?base=${encodeURIComponent(config.baseCurrency)}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`FX route returned ${response.status}`);
        }

        const nextSnapshot = (await response.json()) as FxSnapshot;

        if (cancelled) {
          return;
        }

        setSnapshot(nextSnapshot);
        setSelectedCurrencyState((current) => {
          const availableCodes = new Set(nextSnapshot.availableTargets.map((item) => item.code));
          if (availableCodes.has(current)) {
            return current;
          }

          return getInitialTargetCurrency({
            defaultTargets: config.defaultTargets,
            snapshot: nextSnapshot,
            storageKey: config.storageKey,
          });
        });
        setStatus("ready");
      } catch {
        if (!cancelled) {
          setStatus(config.initialSnapshot ? "ready" : "error");
        }
      }
    }

    void refreshSnapshot();

    return () => {
      cancelled = true;
    };
  }, [config.baseCurrency, config.defaultTargets, config.initialSnapshot, config.storageKey]);

  useEffect(() => {
    setStoredTarget(config.storageKey, selectedCurrency);
  }, [config.storageKey, selectedCurrency]);

  const value = useMemo<GuideCurrencyContextValue>(
    () => ({
      config,
      snapshot,
      selectedCurrency,
      setSelectedCurrency: setSelectedCurrencyState,
      status,
    }),
    [config, snapshot, selectedCurrency, status],
  );

  return <GuideCurrencyContext.Provider value={value}>{children}</GuideCurrencyContext.Provider>;
}

function useGuideCurrency() {
  const value = useContext(GuideCurrencyContext);

  if (!value) {
    throw new Error("Guide currency components must be rendered inside GuideCurrencyProvider.");
  }

  return value;
}

function formatCurrencyAmount(amount: number, currency: string) {
  const absolute = Math.abs(amount);
  const maximumFractionDigits = absolute >= 100 ? 0 : absolute >= 10 ? 1 : 2;

  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(amount);
}

function convertGuideMoney(money: GuideMoney, snapshot: FxSnapshot | null, targetCurrency: string) {
  if (!snapshot || money.currency !== snapshot.base) {
    return null;
  }

  const rate = snapshot.rates[targetCurrency];

  if (!rate || !Number.isFinite(rate)) {
    return null;
  }

  if (typeof money.amount === "number") {
    return {
      single: true,
      value: money.amount * rate,
    } as const;
  }

  if (typeof money.min === "number" && typeof money.max === "number") {
    return {
      single: false,
      min: money.min * rate,
      max: money.max * rate,
    } as const;
  }

  return null;
}

function formatGuideMoney(money: GuideMoney, snapshot: FxSnapshot | null, targetCurrency: string) {
  const converted = convertGuideMoney(money, snapshot, targetCurrency);

  if (!converted) {
    return null;
  }

  if (converted.single) {
    return formatCurrencyAmount(converted.value, targetCurrency);
  }

  return `${formatCurrencyAmount(converted.min, targetCurrency)} - ${formatCurrencyAmount(converted.max, targetCurrency)}`;
}

export function GuideConvertedAmount({
  money,
  align = "left",
  className,
}: {
  money?: GuideMoney;
  align?: "left" | "right";
  className?: string;
}) {
  const { snapshot, selectedCurrency } = useGuideCurrency();

  if (!money) {
    return null;
  }

  const formatted = formatGuideMoney(money, snapshot, selectedCurrency);

  if (!formatted) {
    return null;
  }

  return (
    <p
      className={[
        "text-[0.86rem] leading-6 text-slate-500",
        align === "right" ? "text-left md:text-right" : "text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      Yaklasik <span className="font-semibold text-slate-700">{formatted}</span>
    </p>
  );
}

export function GuideCurrencyPanel({ className }: { className?: string }) {
  const { config, snapshot, selectedCurrency, setSelectedCurrency, status } = useGuideCurrency();
  const [amountInput, setAmountInput] = useState("50");

  const targetOptions = useMemo(() => {
    const available = snapshot?.availableTargets ?? [];
    const defaults = new Set(config.defaultTargets);

    return [...available].sort((left, right) => {
      const leftPriority = defaults.has(left.code) ? 0 : 1;
      const rightPriority = defaults.has(right.code) ? 0 : 1;

      if (leftPriority !== rightPriority) {
        return leftPriority - rightPriority;
      }

      return left.code.localeCompare(right.code, "en");
    });
  }, [config.defaultTargets, snapshot]);

  const quickTargets = useMemo(() => {
    const availableCodes = new Set(targetOptions.map((item) => item.code));
    return config.defaultTargets.filter((code) => availableCodes.has(code)).slice(0, 3);
  }, [config.defaultTargets, targetOptions]);

  const parsedAmount = Number.parseFloat(amountInput.replace(",", "."));
  const isAmountValid = Number.isFinite(parsedAmount) && parsedAmount > 0;
  const selectedRate = snapshot?.rates[selectedCurrency] ?? null;
  const convertedAmount =
    selectedRate && isAmountValid ? formatCurrencyAmount(parsedAmount * selectedRate, selectedCurrency) : null;
  const singleUnitText =
    selectedRate && snapshot ? formatCurrencyAmount(selectedRate, selectedCurrency) : null;
  const updatedAt = snapshot?.updatedAt
    ? new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium" }).format(new Date(snapshot.updatedAt))
    : null;

  return (
    <div
      className={[
        "rounded-[1.35rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(247,250,249,0.97)_100%)] p-3.5 shadow-[0_16px_34px_-30px_rgba(15,23,42,0.12)] backdrop-blur-[2px]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef4f7] text-[#56738a]">
          <ArrowRightLeft className="h-4 w-4" strokeWidth={1.9} />
        </span>
        <div className="min-w-0">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-400">Para cevir</p>
          <h3 className="mt-0.5 text-[0.92rem] font-semibold leading-5 text-slate-950">
            {config.baseCurrency} to {selectedCurrency}
          </h3>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {quickTargets.map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setSelectedCurrency(code)}
            className={[
              "rounded-full px-2 py-1.5 text-[0.78rem] font-semibold transition",
              selectedCurrency === code
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300",
            ].join(" ")}
          >
            {code}
          </button>
        ))}
      </div>

      <label className="mt-3 block">
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Tutar</span>
        <div className="mt-1.5 flex items-center rounded-[1rem] border border-slate-200 bg-white px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
          <input
            type="number"
            min="0"
            step="0.1"
            inputMode="decimal"
            value={amountInput}
            onChange={(event) => setAmountInput(event.target.value)}
            className="h-10 w-full appearance-none bg-transparent text-[1.28rem] font-semibold tracking-[-0.04em] text-slate-950 outline-none"
          />
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
            {config.baseCurrency}
          </span>
        </div>
      </label>

      <div className="mt-3 rounded-[1rem] border border-slate-200/80 bg-[#f5f8f7] px-3.5 py-3">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Yaklasik</p>
        {status === "loading" && !snapshot ? (
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.9} />
            Kur verisi yukleniyor
          </div>
        ) : status === "error" || !convertedAmount ? (
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Su an kur verisi alinamadi. Yerel fiyatlar gosterilmeye devam ediyor.
          </p>
        ) : (
          <>
            <p className="mt-1.5 text-[1.34rem] font-semibold leading-tight tracking-[-0.04em] text-slate-950">
              {convertedAmount}
            </p>
            {singleUnitText ? (
              <p className="mt-1 text-[0.78rem] leading-5 text-slate-500">
                1 {config.baseCurrency} = <span className="font-semibold text-slate-700">{singleUnitText}</span>
              </p>
            ) : null}
          </>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-[0.72rem] text-slate-500">
        <div className="min-w-0 flex items-center gap-1.5">
          <Landmark className="h-3.5 w-3.5 shrink-0 text-slate-400" strokeWidth={1.9} />
          <span className="truncate">{snapshot?.sourceLabel ?? config.sourceLabel}</span>
          {updatedAt ? <span className="shrink-0">| {updatedAt}</span> : null}
        </div>
        <a
          href={snapshot?.sourceUrl ?? config.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-slate-700 hover:text-slate-950"
        >
          Kaynak
          <Coins className="h-3.5 w-3.5" strokeWidth={1.9} />
        </a>
      </div>
    </div>
  );
}
