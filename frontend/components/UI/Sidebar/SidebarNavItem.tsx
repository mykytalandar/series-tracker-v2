import Link from "next/link";
import { SidebarItem } from "./sidebar.config";
import { usePathname } from "next/navigation";

type Props = {
  item: SidebarItem;
  onClose: () => void;
};

export default function SidebarNavItem({ item, onClose }: Props) {
  const Icon = item.icon;
  const pathname = usePathname();

  return (
    <Link
      href={item.href}
      onClick={onClose}
      className={`
        p-3 rounded-[15px]
        ${pathname === item.href ? "bg-surface-hover text-primary-deep" : ""}
      `}
    >
      <div className="flex row items-center gap-[20px] ml-[20px]">
        <Icon size={25} />
        <span className="text-lg font-semibold">{item.label}</span>
      </div>
    </Link>
  );
}
