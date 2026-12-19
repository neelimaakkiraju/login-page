const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email) {
  const value = email.trim();
  if (!value) return "Enter your email address.";
  if (!EMAIL_RE.test(value)) return "Enter a valid email, like name@example.com.";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Enter your password.";
  if (password.length < 8) return "Use at least 8 characters.";
  return "";
}

// 0 (empty) .. 4 (strong). Deliberately simple and explainable — length first, then variety.
export function passwordStrength(password) {
  if (!password) return { score: 0, label: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score++;
  if (password.length < 8) score = Math.min(score, 1);
  return { score, label: ["Too short", "Weak", "Okay", "Good", "Strong"][score] };
}
