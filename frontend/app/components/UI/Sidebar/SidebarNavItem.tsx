import Link from 'next/link';
import { SidebarItem } from "./sidebar.config";

type Props = {
  item: SidebarItem;
};

export default function SidebarNavItem({ item }: Props) {
  const Icon = item.icon;

  return (
    <Link href={item.href} className="p-4 hover:bg-surface-hover hover:text-primary-deep rounded-[15px]">
      <div className="flex row items-center gap-[30px] ml-[20px]">
        <Icon size={30} />
        <span className="text-xl font-semibold">{item.label}</span>
      </div>
    </Link>
  );
}
