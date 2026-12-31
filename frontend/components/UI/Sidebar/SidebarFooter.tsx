import { Astroid, Sun } from "lucide-react";
import ThemeSwitcher from "../../ThemeSwitcher/ThemeSwitcher";
import { useT } from "next-i18next/client";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";

export default function SidebarFooter() {
  const { t } = useT("sidebar");
  return (
    <>
      <div className="flex flex-col py-5">
        <div className="">
          <div className="flex flex-col items-center justify-between gap-[10px] ml-[20px]">
            <div className="w-full flex justify-between ml-[25px]">
              <div className="flex items-center gap-[20px]">
                <Sun size={20} />
                <span className="text-base font-semibold">
                  {t("sidebar.theme")}
                </span>
              </div>
              <ThemeSwitcher variant="sidebar" />
            </div>
            <LanguageSwitcher variant="sidebar" />
          </div>
        </div>
      </div>

      <div
        className="
          relative overflow-hidden
          flex justify-between items-center gap-[10px] 
          mt-[20px] p-3
          bg-surface-hover rounded-[15px]
        "
      >
        <div
          className="
            before:absolute before:bottom-[-90px] before:right-[-70px]
            before:bg-primary-soft before:size-[170px]  before:rounded-[50%]
          "
        />
        <Astroid
          size={40}
          fill="#6366F1"
          strokeWidth={1}
          className="text-primary"
        />
        <div className="flex flex-col">
          <span className="text-lg font-bold z-10">
            {t("sidebar.slogan.tagline")}
          </span>
          <span className="text-text-secondary font-medium z-10">
            {t("sidebar.slogan.subtitle")}
          </span>
        </div>
      </div>
    </>
  );
}
