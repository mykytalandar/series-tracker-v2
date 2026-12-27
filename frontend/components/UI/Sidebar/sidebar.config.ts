import {
  House,
  Layers,
  Workflow,
  SquareArrowRightEnter,
  FilePen,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SidebarItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const sidebarItems: SidebarItem[] = [
  {
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    label: "Features",
    href: "/#features",
    icon: Layers,
  },
  {
    label: "How It Works",
    href: "/#how-it-works",
    icon: Workflow,
  },
];

export type SidebarActionItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const sidebarActions: SidebarActionItem[] = [
  {
    label: "Log In",
    href: "/login",
    icon: SquareArrowRightEnter,
  },
  {
    label: "Sign Up",
    href: "/register",
    icon: FilePen,
  },
];
