"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useT } from "next-i18next/client";

import { languages, type Locale } from "./LanguageSwitcher.config";

export const useLanguageSwitcher = () => {
  const { i18n } = useT("common");

  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const currentLocale = i18n.resolvedLanguage as Locale;

  const currentLanguage = languages.find(
    (language) => language.code === currentLocale,
  );

  const handleLanguageChange = (locale: Locale) => {
    console.log("click");
    if (locale === currentLocale) {
      setIsOpen(false);
      return;
    }

    const segments = pathname.split("/");
    segments[1] = locale;

    router.push(segments.join("/"));
    setIsOpen(false);
  };

  return {
    dropdownRef,
    languages,
    currentLocale,
    currentLanguage,
    isOpen,
    setIsOpen,
    handleLanguageChange,
  };
};
