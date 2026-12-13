"use client";

import { useState, useRef, useEffect, useId } from "react";
import { countries, getCountry } from "../../../data/countries";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CountrySelector({
  value,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const selected = getCountry(value);

  const filtered = countries.filter((country) =>
    `${country.name} ${country.code}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  useEffect(() => {
    if (!open) return;

    searchRef.current?.focus();

    function handleOutside(event: PointerEvent) {
      if (
        !containerRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
        setSearch("");
      }
    }

    document.addEventListener("pointerdown", handleOutside);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutside
      );
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          setSearch("");
          buttonRef.current?.focus();
        }
      }}
    >
      <span className="mb-2 block text-sm font-medium">
        Country *
      </span>

      <button
        ref={buttonRef}
        type="button"
        aria-label={`Country: ${selected?.name || "Select your country"}`}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => {
          setOpen((current) => !current);
          setSearch("");
        }}
        className="flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left text-sm outline-none transition hover:border-[#FE5E04] focus:border-[#FE5E04]"
      >
        {selected ? (
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="text-lg">
              {selected.flag}
            </span>
            {selected.name}
          </span>
        ) : (
          <span className="text-[var(--muted)]">
            Select your country
          </span>
        )}

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          id={listId}
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-xl"
        >
          <div className="border-b border-[var(--border)] p-3">
            <input
              ref={searchRef}
              type="search"
              aria-label="Search countries"
              autoComplete="off"
              placeholder="Search country..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                }
              }}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[#FE5E04]"
            />
          </div>

          <div className="max-h-64 overflow-y-auto overscroll-contain p-1">
            {filtered.length === 0 ? (
              <p className="p-4 text-sm text-[var(--muted)]">
                No countries found.
              </p>
            ) : (
              filtered.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  aria-pressed={value === country.code}
                  onClick={() => {
                    onChange(country.code);
                    setOpen(false);
                    setSearch("");
                    buttonRef.current?.focus();
                  }}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition hover:bg-[var(--surface-soft)] focus-visible:outline-2 focus-visible:outline-[#FE5E04] ${
                    value === country.code
                      ? "bg-[#FE5E04]/10"
                      : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-lg"
                  >
                    {country.flag}
                  </span>

                  <span className="flex-1">
                    {country.name}
                  </span>

                  {value === country.code && (
                    <span
                      aria-hidden="true"
                      className="font-semibold text-[#FE5E04]"
                    >
                      ✓
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}