import { Moon, Sun } from "lucide-react";

type HeaderThemeSwitcherProps = {
  toggleTheme: () => void;
  isDarkTheme: boolean;
};

export default function HeaderThemeSwitcher({
  toggleTheme,
  isDarkTheme,
}: HeaderThemeSwitcherProps) {
  const themeLabel = isDarkTheme
    ? "Switch to light mode"
    : "Switch to dark mode";

  return (
    <button
      onClick={toggleTheme}
      className="lg:hover:text-primary"
      title={themeLabel}
      aria-label={themeLabel}
    >
      {isDarkTheme ? <Moon /> : <Sun />}
    </button>
  );
}
