import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguageSwitcher } from "../useLanguageSwitcher";

export default function SidebarLanguageSwitcher() {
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
    <div
      ref={dropdownRef}
      className={`transition-none p-3 w-full rounded-xl ${isOpen ? "bg-primary-soft" : ""}`}
    >
      <button
        className="w-full flex flex-row justify-between items-center"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
      >
        <div className="flex flex-row items-center gap-[20px]">
          <Globe size={20} />
          <span className="text-base font-semibold">
            {currentLanguage?.label}
          </span>
        </div>
        <ChevronDown
          size={20}
          strokeWidth={3}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Available languages"
          className="w-full rounded-xl bg-primary-soft p-1"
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
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium"
              >
                <span className={`${isSelected ? "font-bold" : ""}`}>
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
