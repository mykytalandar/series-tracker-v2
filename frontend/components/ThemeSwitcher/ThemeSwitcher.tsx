"use client";

import { useTheme } from "next-themes";
import { Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import SidebarThemeSwitcher from "./SidebarThemeSwitcher";
import HeaderThemeSwitcher from "./HeaderThemeSwitcher";

type ThemeSwitcherProps = {
  variant: "sidebar" | "header";
};

export default function ThemeSwitcher({ variant }: ThemeSwitcherProps) {
  const { resolvedTheme, setTheme } = useTheme();

  // No subscription is needed because the mounted state doesn't change externally.
  const emptySubscribe = () => () => {};

  // Prevents hydration mismatch by returning false on the server and true after hydration.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <button type="button" aria-label="Toggle theme">
        <Sun />
      </button>
    );
  }

  const isDarkTheme = resolvedTheme === "dark";

  switch (variant) {
    case "sidebar":
      return (
        <SidebarThemeSwitcher toggleTheme={toggleTheme} isDarkTheme={isDarkTheme} />
      );
    case "header":
      return (
        <HeaderThemeSwitcher toggleTheme={toggleTheme} isDarkTheme={isDarkTheme} />
      )
  }
}
