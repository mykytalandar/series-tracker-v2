import Link from "next/link";
import { sidebarActions } from "./sidebar.config";
import { useT } from "next-i18next/client";

export default function SidebarActions() {
  const { t } = useT("sidebar");

  return (
    <div className="flex flex-col py-5">
      {sidebarActions.map((action) => {
        const Icon = action.icon;

        return (
          <Link
            key={action.href}
            href={action.href}
            className="p-4 hover:bg-surface-hover hover:text-primary-deep rounded-[15px]"
          >
            <div className="flex items-center gap-[20px] ml-[20px]">
              <Icon size={20} />
              <span className="text-base font-semibold">{t(action.labelKey)}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
