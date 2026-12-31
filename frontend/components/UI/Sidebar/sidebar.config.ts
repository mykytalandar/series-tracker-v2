import {
  House,
  Layers,
  Workflow,
  SquareArrowRightEnter,
  FilePen,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SidebarItem = {
  labelKey: string;
  href: string;
  icon: LucideIcon;
};

export const sidebarItems: SidebarItem[] = [
  {
    labelKey: "sidebar.home",
    href: "/",
    icon: House,
  },
  {
    labelKey: "sidebar.features",
    href: "/#features",
    icon: Layers,
  },
  {
    labelKey: "sidebar.howItWorks",
    href: "/#how-it-works",
    icon: Workflow,
  },
];

export type SidebarActionItem = {
  labelKey: string;
  href: string;
  icon: LucideIcon;
};

export const sidebarActions: SidebarActionItem[] = [
  {
    labelKey: "sidebar.login",
    href: "/login",
    icon: SquareArrowRightEnter,
  },
  {
    labelKey: "sidebar.register",
    href: "/register",
    icon: FilePen,
  },
];
