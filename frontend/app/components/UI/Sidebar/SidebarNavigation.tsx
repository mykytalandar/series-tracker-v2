import { sidebarItems } from "./sidebar.config";
import SidebarNavItem from "./SidebarNavItem";

export default function SidebarNavigation() {
    return (
        <nav className="flex flex-col py-5">
            {sidebarItems.map((item) => (
                <SidebarNavItem key={item.href} item={item} />
            ))}
        </nav>
    );
};