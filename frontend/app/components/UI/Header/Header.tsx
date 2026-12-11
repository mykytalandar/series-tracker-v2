"use client";

import { Clapperboard, Menu } from "lucide-react";
import ThemeSwitcher from "../../ThemeSwitcher/ThemeSwitcher";
import { useEffect, useState } from "react";
import Sidebar from "../Sidebar/Sidebar";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleMenu = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsSidebarOpen(false);
  };

  return (
    <header className="flex row justify-between items-center p-5">
      <div className="flex gap-[10px] items-center">
        <div className="bg-black w-[40px] h-[40px] rounded-[10px] flex justify-center items-center">
          <Clapperboard className="text-primary" />
        </div>
        <span className="text-xl font-bold">
          Series <br />
          Tracker
        </span>
      </div>
      <ThemeSwitcher />
      <div className="flex row justify-between gap-[30px]">
        <button className="font-semibold">Log In</button>
        <button
          className="
            font-semibold text-button-text
            px-4 py-3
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
