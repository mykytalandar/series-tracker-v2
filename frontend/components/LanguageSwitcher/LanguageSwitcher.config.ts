export const languages = [
  { code: "en", label: "English" },
  { code: "uk", label: "Українська" },
  { code: "pl", label: "Polski" },
] as const;

export type Locale = (typeof languages)[number]["code"];