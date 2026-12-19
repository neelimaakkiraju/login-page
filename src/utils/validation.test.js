import { describe, it, expect } from "vitest";
import { validateEmail, validatePassword, passwordStrength } from "./validation";
import { friendlyAuthError } from "./authErrors";

describe("validation", () => {
  it("validates emails", () => {
    expect(validateEmail("")).toMatch(/enter your email/i);
    expect(validateEmail("nope")).toMatch(/valid email/i);
    expect(validateEmail("  me@example.com ")).toBe("");
  });

  it("requires 8+ character passwords", () => {
    expect(validatePassword("")).toMatch(/enter your password/i);
    expect(validatePassword("short")).toMatch(/8 characters/i);
    expect(validatePassword("longenough")).toBe("");
  });

  it("scores password strength", () => {
    expect(passwordStrength("").score).toBe(0);
    expect(passwordStrength("abc").label).toBe("Too short");
    expect(passwordStrength("password").score).toBe(1);
    expect(passwordStrength("Password1234").score).toBe(3);
    expect(passwordStrength("Tr0ub4dor&3-horse").score).toBe(4);
  });
});

describe("friendlyAuthError", () => {
  it("maps known codes without leaking Firebase internals", () => {
    expect(friendlyAuthError({ code: "auth/invalid-credential" })).toMatch(/don't match/);
    expect(friendlyAuthError({ code: "auth/too-many-requests" })).toMatch(/too many/i);
  });
  it("falls back to a generic message", () => {
    expect(friendlyAuthError(new Error("Firebase: Error (auth/whatever)."))).toBe("Something went wrong. Please try again.");
  });
});
