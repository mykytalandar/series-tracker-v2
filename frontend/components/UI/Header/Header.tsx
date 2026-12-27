"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleMenu = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsSidebarOpen(false);
  };

  return (
    <header className="flex row justify-between items-center py-[20px] px-[20px]">
      <BrandLogo />
      <div className="flex row justify-between items-center gap-[15px]">
        <button className="font-bold text-sm text-nowrap">Log In</button>
        <button
          className="
            font-semibold text-sm text-button-text text-nowrap 
            px-3 py-3
            rounded-[12px]
            bg-primary hover:bg-primary-hover
          "
        >
          Sign Up
        </button>
        <button
          onClick={toggleMenu}
          className="flex justify-center items-center w-[40px] h-[40px]"
        >
          <Menu strokeWidth={3} />
        </button>
      </div>
      <Sidebar isOpen={isSidebarOpen} onClose={closeMenu} />
    </header>
  );
}
