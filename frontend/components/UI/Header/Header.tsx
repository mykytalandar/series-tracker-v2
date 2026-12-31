"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";
import { sidebarItems } from "../Sidebar/sidebar.config";
import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher/ThemeSwitcher";
import { usePathname } from "next/navigation";
import { useT } from "next-i18next/client";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const { t } = useT(["sidebar", "common"]);

  const toggleMenu = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsSidebarOpen(false);
  };

  return (
    <header className="flex row justify-between items-center gap-[10px] py-[20px] px-[20px] lg:px-[60px]">
      <BrandLogo />

      {/* Header navigation starting from tablet breakpoint */}
      <nav className="hidden sm:flex">
        <ul className="flex flex-row items-center gap-[20px]">
          {sidebarItems.map((item) => (
            <li key={item.labelKey} className="text-center">
              <Link
                href={item.href}
                className={`inline-block text-base lg:text-lg font-medium lg:hover:text-primary
                    ${pathname === item.href ? "text-primary lg:font-bold" : ""}`}
              >
                {t(item.labelKey, { ns: "sidebar" })}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex row justify-between items-center gap-[15px] sm:gap-[25px] lg:gap-[40px]">
        <div className="hidden sm:flex">
          <ThemeSwitcher variant="header" />
        </div>

        <div className="hidden flex flex-row">
          <button className="font-bold text-sm lg:text-base text-nowrap lg:hover:text-primary">
            {t("header.login", { ns: "common" })}
          </button>
          <button
            className="
              font-semibold text-sm lg:text-base text-button-text text-nowrap
              px-3 py-3
              rounded-[12px]
              bg-primary hover:bg-primary-hover
            "
          >
            {t("header.register", { ns: "common" })}
          </button>
        </div>

        <div>
          <Link
            href={"/login"}
            className="
              font-semibold text-xs md:text-sm lg:text-base text-button-text text-nowrap
              p-3
              rounded-[12px]
              bg-primary hover:bg-primary-hover
            "
          >
            {t("header.auth", { ns: "common" })}
          </Link>
        </div>

        <button
          onClick={toggleMenu}
          className="flex justify-center items-center w-[24px] h-[24px] sm:hidden"
        >
          <Menu strokeWidth={3} />
        </button>
      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={closeMenu} />
    </header>
  );
}
