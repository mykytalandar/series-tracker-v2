"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";
import { sidebarItems } from "../Sidebar/sidebar.config";
import Link from "next/link";
import ThemeSwitcher from "@/components/ThemeSwitcher/ThemeSwitcher";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsSidebarOpen(false);
  };

  return (
    <header className="flex row justify-between items-center py-[20px] px-[20px] lg:px-[60px]">
      <BrandLogo />

      <nav className="hidden sm:flex">
        <ul className="flex flex-row gap-[20px]">
          {sidebarItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={
                  `text-base lg:text-lg font-medium lg:hover:text-primary
                    ${pathname === item.href ? "text-primary lg:font-bold" : ""}`
                }
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex row justify-between items-center gap-[15px] sm:gap-[25px] lg:gap-[40px]">
        <div className="hidden sm:flex">
          <ThemeSwitcher variant="header" />
        </div>
        <button className="font-bold text-sm lg:text-base text-nowrap lg:hover:text-primary">
          Log In
        </button>
        <button
          className="
            font-semibold text-sm lg:text-base text-button-text text-nowrap
            px-3 py-3
            rounded-[12px]
            bg-primary hover:bg-primary-hover
          "
        >
          Sign Up
        </button>
        <button
          onClick={toggleMenu}
          className="flex justify-center items-center w-[40px] h-[40px] sm:hidden"
        >
          <Menu strokeWidth={3} />
        </button>
      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={closeMenu} />
    </header>
  );
}
