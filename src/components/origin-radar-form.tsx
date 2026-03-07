"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import type { AirportSearchPlace } from "@/lib/airport-catalog";

interface OriginRadarFormProps {
  examples: string[];
  initialSuggestions: AirportSearchPlace[];
  selectedCode: string;
  selectedLabel: string;
  showSelectedOnLoad?: boolean;
}

function normalizeValue(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function OriginRadarForm({
  examples,
  initialSuggestions,
  selectedCode,
  selectedLabel,
  showSelectedOnLoad = false,
}: OriginRadarFormProps) {
  const [value, setValue] = useState(showSelectedOnLoad ? selectedLabel : "");
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [suggestions, setSuggestions] =
    useState<AirportSearchPlace[]>(initialSuggestions);
  const [exampleIndex, setExampleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setValue(showSelectedOnLoad ? selectedLabel : "");
    setSuggestions(initialSuggestions);
    setActiveIndex(0);
  }, [initialSuggestions, selectedCode, selectedLabel, showSelectedOnLoad]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    }

    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, []);

  const normalizedValue = useMemo(() => normalizeValue(value), [value]);

  useEffect(() => {
    if (value || isFocused || isOpen || examples.length === 0) {
      setTypedLength(0);
      setIsDeleting(false);
      return;
    }

    const currentExample = examples[exampleIndex % examples.length] ?? "";

    if (!currentExample) {
      return;
    }

    const timeout = window.setTimeout(() => {
      if (!isDeleting && typedLength < currentExample.length) {
        setTypedLength((current) => current + 1);
        return;
      }

      if (!isDeleting && typedLength === currentExample.length) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && typedLength > 0) {
        setTypedLength((current) => current - 1);
        return;
      }

      setIsDeleting(false);
      setExampleIndex((current) => (current + 1) % examples.length);
    }, !isDeleting && typedLength === currentExample.length ? 1150 : isDeleting ? 40 : 75);

    return () => window.clearTimeout(timeout);
  }, [exampleIndex, examples, isDeleting, isFocused, isOpen, typedLength, value]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (!normalizedValue) {
      setSuggestions(initialSuggestions);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setIsLoading(true);

      try {
        const response = await fetch(
          `/api/origin-search?q=${encodeURIComponent(value)}&limit=8`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("search failed");
        }

        const payload = (await response.json()) as AirportSearchPlace[];
        setSuggestions(payload);
        setActiveIndex(0);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 120);

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [initialSuggestions, isOpen, normalizedValue, value]);

  const animatedPlaceholder = useMemo(() => {
    if (value || isFocused || isOpen || examples.length === 0) {
      return "Havalimanı ara";
    }

    const currentExample = examples[exampleIndex % examples.length] ?? "";
    return currentExample.slice(0, typedLength) || "Havalimanı ara";
  }, [exampleIndex, examples, isFocused, isOpen, typedLength, value]);

  function navigate(code: string) {
    window.location.assign(`/?origin=${code}#firsatlar`);
  }

  function commit(option?: AirportSearchPlace) {
    const nextOption = option ?? suggestions[0];

    if (!nextOption) {
      navigate(selectedCode);
      return;
    }

    setValue(nextOption.airport);
    setIsOpen(false);
    navigate(nextOption.code);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!isOpen && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      setIsOpen(true);
      return;
    }

    if (!suggestions.length) {
      if (event.key === "Enter") {
        event.preventDefault();
      }

      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % suggestions.length);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        current === 0 ? suggestions.length - 1 : current - 1,
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();
      commit(suggestions[activeIndex] ?? suggestions[0]);
    }

    if (event.key === "Escape") {
      setIsOpen(false);
      setIsFocused(false);
    }
  }

  return (
    <div ref={containerRef} className="relative mx-auto max-w-[860px]">
      <form
        className="block"
        onSubmit={(event) => {
          event.preventDefault();
          commit();
        }}
      >
        <div className="relative flex-1">
          <input
            aria-label="Çıkış havalimanı ara"
            autoComplete="off"
            className="w-full rounded-full border border-white/75 bg-[rgba(255,255,255,0.95)] px-8 py-5 text-[1.08rem] text-[var(--ink)] shadow-[0_22px_70px_rgba(7,12,18,0.14)] outline-none transition duration-200 placeholder:text-[rgba(20,32,43,0.38)] focus:border-white focus:bg-white focus:shadow-[0_28px_90px_rgba(7,12,18,0.2)]"
            id="origin-radar-input"
            placeholder={animatedPlaceholder}
            type="text"
            value={value}
            onBlur={() => setIsFocused(false)}
            onChange={(event) => {
              setValue(event.target.value);
              setActiveIndex(0);
              setIsOpen(true);
            }}
            onFocus={() => {
              setIsFocused(true);
              setIsOpen(true);
            }}
            onKeyDown={onKeyDown}
          />

          {isOpen ? (
            <div className="scrollbar-none absolute left-0 right-0 top-full z-40 mt-4 max-h-[min(30rem,calc(100svh-240px))] overflow-auto overscroll-contain rounded-[32px] border border-[rgba(20,32,43,0.07)] bg-[rgba(255,255,255,0.97)] p-2 shadow-[0_34px_110px_rgba(14,18,25,0.2)] backdrop-blur-md">
              {suggestions.length > 0 ? (
                suggestions.map((option, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={`${option.code}-${option.airport}`}
                      className={`flex w-full items-center justify-between gap-4 rounded-[24px] px-5 py-4 text-left transition ${
                        isActive
                          ? "bg-[rgba(14,90,97,0.08)] text-[var(--ink)]"
                          : "text-[var(--ink)] hover:bg-[rgba(20,32,43,0.032)]"
                      }`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => commit(option)}
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-base font-medium">
                          {option.airport}
                        </span>
                        <span className="mt-1 block truncate text-sm text-[var(--muted)]">
                          {option.city}, {option.country}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-full border border-[rgba(20,32,43,0.06)] bg-[rgba(247,246,242,0.95)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-[rgba(20,32,43,0.46)]">
                        {option.code}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="px-5 py-4 text-sm text-[var(--muted)]">
                  {isLoading ? "Aranıyor..." : "Eşleşen havalimanı bulunamadı."}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </form>
    </div>
  );
}
