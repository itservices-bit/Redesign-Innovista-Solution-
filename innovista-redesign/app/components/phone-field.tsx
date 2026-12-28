"use client";

import { useState, useCallback, type JSX } from "react";
import PhoneInput from "react-phone-number-input/input";
import "react-phone-number-input/style.css";
import flags from "react-phone-number-input/flags";
import { parsePhoneNumber, type CountryCode } from "libphonenumber-js";
import { DEFAULT_COUNTRY, isValidPhone, getCountryList } from "../lib/phone";

type FlagComponent = (props: { title: string }) => JSX.Element;
const FLAGS = flags as Record<string, FlagComponent | undefined>;

type PhoneFieldProps = {
  value?: string;
  onChange?: (e164: string) => void;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  placeholder?: string;
  label?: string;
  error?: string;
};

export function PhoneField({
  value = "",
  onChange,
  disabled = false,
  required = true,
  id,
  placeholder,
  label = "Phone number",
  error: externalError,
}: PhoneFieldProps) {
  const [country, setCountry] = useState<CountryCode>(DEFAULT_COUNTRY);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [touched, setTouched] = useState(false);

  const countries = getCountryList();
  const current = countries.find((c) => c.code === country) ?? countries[0];
  const filtered = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) || c.dialCode.includes(search),
  );

  const displayValue = value || "";
  const isInvalid = touched && !!displayValue && !isValidPhone(displayValue);
  const errorText = externalError || (isInvalid ? `Enter a valid phone number for ${current.name}` : "");

  const handleChange = useCallback(
    (next?: string) => {
      const e164 = next || "";
      setTouched(true);
      onChange?.(e164);
      try {
        const parsed = parsePhoneNumber(e164);
        if (parsed?.country) setCountry(parsed.country as CountryCode);
      } catch {}
    },
    [onChange],
  );

  const handleBlur = useCallback(() => {
    setTouched(true);
  }, []);

  const selectCountry = useCallback((code: CountryCode) => {
    setCountry(code);
    setOpen(false);
    setSearch("");
  }, []);

  const flagFor = (code: CountryCode, title: string) => {
    const Flag = FLAGS[code];
    return Flag ? <Flag title={title} /> : null;
  };

  return (
    <div className="phone-field" style={{ position: "relative", width: "100%" }}>
      <label
        htmlFor={id ?? "phone-field"}
        className="phone-field__label"
      >
        {label} {required && <span className="required" aria-hidden="true">*</span>}
      </label>
      <div className="phone-field__wrapper">
        <PhoneInput
          id={id ?? "phone-field"}
          name="phone"
          defaultCountry={DEFAULT_COUNTRY}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          required={required}
          autoComplete="tel"
          placeholder={placeholder}
          flags={FLAGS as never}
          aria-invalid={isInvalid || undefined}
          aria-describedby={errorText ? `${id ?? "phone-field"}-error` : undefined}
        />
        <button
          type="button"
          className="phone-field__country-picker"
          aria-label="Select country"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          disabled={disabled}
        >
          <span className="phone-field__flag">{flagFor(current.code, current.name)}</span>
          <span className="phone-field__dial">{current.dialCode}</span>
          <span className="phone-field__arrow" aria-hidden="true">
            ▼
          </span>
        </button>
      </div>
      {open && (
        <div
          className="phone-field__menu"
          role="listbox"
          aria-label="Country"
          onMouseDown={(event) => event.stopPropagation()}
        >
          <input
            className="phone-field__menu-search"
            type="text"
            placeholder="Search country…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            autoComplete="off"
            autoCapitalize="none"
          />
          <ul role="listbox">
            {filtered.map((c) => (
              <li
                key={c.code}
                role="option"
                aria-selected={c.code === country}
                onClick={() => selectCountry(c.code)}
                className={c.code === country ? "phone-field__menu-item phone-field__menu-item--active" : "phone-field__menu-item"}
              >
                <span className="phone-field__menu-flag">{flagFor(c.code, c.name)}</span>
                <span className="phone-field__menu-name">{c.name}</span>
                <span className="phone-field__menu-dial">{c.dialCode}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {errorText && (
        <span id={`${id ?? "phone-field"}-error`} className="phone-field__error" role="alert">
          {errorText}
        </span>
      )}
    </div>
  );
}

export default PhoneField;
