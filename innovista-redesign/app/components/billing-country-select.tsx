"use client";

import React, { useState, useCallback, useMemo } from "react";
import * as Flags from "country-flag-icons/react/3x2";
import { getDeterministicCountryList } from "../lib/country-data";

type BillingCountrySelectProps = {
  value: string;
  onChange: (code: string) => void;
  disabled?: boolean;
  error?: string;
};

const FLAG_COMPONENTS: Record<string, React.ComponentType<{ className?: string }>> = Flags as unknown as Record<string, React.ComponentType<{ className?: string }>>;

export function BillingCountrySelect({ value, onChange, disabled = false, error }: BillingCountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const countries = useMemo(() => getDeterministicCountryList(), []);
  const current = countries.find((c) => c.code === value) ?? null;
  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const Flag = current ? FLAG_COMPONENTS[current.code] : null;

  const handleSelect = useCallback((code: string) => {
    onChange(code);
    setOpen(false);
    setSearch("");
  }, [onChange]);

  const handleBlur = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <div className="country-select" style={{ position: "relative", width: "100%" }}>
      <button
        type="button"
        className="country-select__trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen(!open)}
        disabled={disabled}
        onBlur={handleBlur}
      >
        <span className="country-select__flag-wrapper">
          {current && Flag ? <Flag className="country-select__flag" /> : <span className="country-select__flag country-select__flag--placeholder" />}
          <span className="country-select__name">
            {current ? current.name : "Select country"}
          </span>
        </span>
        <span className="country-select__arrow" aria-hidden="true">▼</span>
      </button>

      {open && (
        <div
          className="country-select__menu"
          role="listbox"
          aria-label="Billing country"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <input
            className="country-select__search"
            type="text"
            placeholder="Search country…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          <ul role="listbox">
            {filtered.length === 0 ? (
              <li role="option" aria-disabled="true" aria-selected="false" className="country-select__menu-item country-select__menu-item--empty">
                No countries found
              </li>
            ) : (
              filtered.map((c) => {
                const FlagComp = FLAG_COMPONENTS[c.code];
                return (
                  <li
                    key={c.code}
                    role="option"
                    aria-selected={c.code === value}
                    onClick={() => handleSelect(c.code)}
                    className={`country-select__menu-item${c.code === value ? " country-select__menu-item--selected" : ""}`}
                  >
                    <span className="country-select__menu-flag-wrapper">
                      {FlagComp ? <FlagComp className="country-select__menu-flag" /> : <span className="country-select__menu-flag country-select__menu-flag--placeholder" />}
                    </span>
                    <span className="country-select__menu-name">{c.name}</span>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}

      {error && (
        <span id="billing-country-error" className="field-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default BillingCountrySelect;
