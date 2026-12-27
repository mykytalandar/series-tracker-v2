import { sidebarItems } from "./sidebar.config";
import SidebarNavItem from "./SidebarNavItem";

type Props = {
  onClose: () => void;
};

export default function SidebarNavigation({ onClose }: Props) {
  return (
    <nav className="flex flex-col py-5">
      {sidebarItems.map((item) => (
        <SidebarNavItem key={item.href} item={item} onClose={onClose} />
      ))}
    </nav>
  );
}
