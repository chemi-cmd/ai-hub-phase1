export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const NOT_READY_NOTICE =
  "Password reset is not enabled yet. It will be added in a later phase. Nothing was sent.";

export function friendlyAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "Email or password is incorrect.";
  if (m.includes("already registered") || m.includes("already been registered")) return "This email is already registered. Try logging in.";
  if (m.includes("email not confirmed")) return "Please confirm your email first, then log in.";
  if (m.includes("password should be")) return "Password is too weak. Use at least 8 characters.";
  if (m.includes("rate limit") || m.includes("too many")) return "Too many attempts. Please wait a few minutes and try again.";
  if (m.includes("signups not allowed") || m.includes("signup is disabled")) return "New signups are currently disabled.";
  if (m.includes("failed to fetch") || m.includes("network")) return "Network error. Check your internet connection and try again.";
  return "Something went wrong. Please try again.";
}
