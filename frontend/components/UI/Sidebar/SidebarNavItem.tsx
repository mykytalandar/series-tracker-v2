import Link from "next/link";
import { SidebarItem } from "./sidebar.config";
import { usePathname } from "next/navigation";
import { useT } from "next-i18next/client";

type Props = {
  item: SidebarItem;
  onClose: () => void;
};

export default function SidebarNavItem({ item, onClose }: Props) {
  const { t, i18n } = useT("sidebar");

  const locale = i18n.resolvedLanguage;
  const localizedHref = `/${locale}${item.href}`;

  const Icon = item.icon;
  const pathname = usePathname();
  const localizedPathname = `${pathname}/`;

  return (
    <Link
      href={localizedHref}
      onClick={onClose}
      className={`
        p-3 rounded-[15px]
        ${localizedPathname === localizedHref ? "bg-surface-hover text-primary" : ""}
      `}
    >
      <div className="flex row items-center gap-[20px] ml-[20px]">
        <Icon size={25} />
        <span className="text-base font-semibold">{t(item.labelKey)}</span>
      </div>
    </Link>
  );
}
