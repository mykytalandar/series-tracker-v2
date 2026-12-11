import { Moon, Sun } from "lucide-react";

type SidebarThemeSwitcherProps = {
  toggleTheme: () => void;
  isDarkTheme: boolean;
};

export default function SidebarThemeSwitcher({
  toggleTheme,
  isDarkTheme,
}: SidebarThemeSwitcherProps) {
  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex gap-[30px]">
        <Sun size={25} />
        <span className="text-lg font-semibold">Theme</span>
      </div>
      <div className="flex flex-row gap-[20px] items-center rounded-[20px] p-2 bg-primary-soft">
        <button
          type="button"
          onClick={toggleTheme}
          className={`p-1 rounded-[40%] ${!isDarkTheme ? "bg-primary" : ""}`}
          aria-label="Toggle theme"
        >
          <Sun
            size={25}
            className={`${!isDarkTheme ? "text-theme-icon-light" : "text-theme-icon-dark"}`}
          />
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className={`p-1 rounded-[40%] ${isDarkTheme ? "bg-primary" : ""}`}
          aria-label="Toggle theme"
        >
          <Moon
            size={25}
            className={`${isDarkTheme ? "text-theme-icon-light" : "text-theme-icon-dark"}`}
          />
        </button>
      </div>
    </div>
  );
}
