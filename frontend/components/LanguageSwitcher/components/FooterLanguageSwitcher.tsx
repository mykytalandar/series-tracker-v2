import { useLanguageSwitcher } from "../useLanguageSwitcher";
import { Check, ChevronDown } from "lucide-react";

export default function FooterLanguageSwither() {
  const {
    dropdownRef,
    isOpen,
    setIsOpen,
    currentLanguage,
    currentLocale,
    languages,
    handleLanguageChange,
  } = useLanguageSwitcher();
  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
        className="flex items-center gap-[10px] rounded-[15px] bg-surface-hover px-3 py-2 text-sm font-semibold transition-colors hover:bg-surface-tertiary"
      >
        <span>{currentLanguage?.code.toUpperCase()}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 top-full lg:top-0 lg:top-[-118px] z-10 min-w-[160px] rounded-xl border border-border bg-surface-hover p-1 shadow-lg lg:shadow-xs"
        >
          {languages.map((language) => {
            const isSelected = language.code === currentLocale;
            return (
              <button
                key={language.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleLanguageChange(language.code)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-surface-tertiary"
              >
                <span
                  className={`${isSelected ? "font-bold text-primary" : ""}`}
                >
                  {language.label}
                </span>
                {isSelected && (
                  <Check size={16} strokeWidth={3} className="text-primary" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
