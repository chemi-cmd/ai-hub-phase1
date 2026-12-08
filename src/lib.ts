export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const PHASE2_NOTICE =
  "Form is valid, but account services are not connected yet (Phase 2). Nothing was created or sent.";
