"use client";

import FooterLanguageSwither from "./components/FooterLanguageSwitcher";
import SidebarLanguageSwitcher from "./components/SidebarLanguageSwitcher";

type LanguageSwitcherProps = {
  variant: "footer" | "sidebar";
};

export default function LanguageSwitcher({ variant }: LanguageSwitcherProps) {
  switch (variant) {
    case "footer":
      return <FooterLanguageSwither />;
    case "sidebar":
      return <SidebarLanguageSwitcher />;
  }
}
