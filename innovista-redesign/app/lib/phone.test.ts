import { describe, expect, it } from "vitest";
import { isValidPhone, normalizePhone } from "./phone";

describe("lib/phone", () => {
  describe("isValidPhone", () => {
    it.each([
      ["+91 9876543210", true],
      ["+44 7911 123456", true],
      ["+91 12345", false],
      ["abc", false],
    ])("validates %s as %s", (input, expected) => {
      expect(isValidPhone(input)).toBe(expected);
    });
  });

  describe("normalizePhone", () => {
    it("converts valid international numbers to E.164", () => {
      expect(normalizePhone("+91 9876543210")).toBe("+919876543210");
      expect(normalizePhone("+44 7911 123456")).toBe("+447911123456");
    });

    it("returns empty string for empty input", () => {
      expect(normalizePhone("")).toBe("");
    });
  });
});
