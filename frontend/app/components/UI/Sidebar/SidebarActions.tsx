import Link from "next/link";
import { sidebarActions } from "./sidebar.config";

export default function SidebarActions() {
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
            <div className="flex items-center gap-[20px] ml-[25px]">
              <Icon size={20} />
              <span className="text-base font-semibold">{action.label}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
