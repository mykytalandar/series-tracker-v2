import { X } from "lucide-react";
import BrandLogo from "@/components/shared/BrandLogo/BrandLogo";

type Props = {
  onClose: () => void;
};

export default function SidebarHeader({ onClose }: Props) {
  return (
    <div className="flex row justify-between items-center">
      <BrandLogo />
      <button onClick={onClose}>
        <X size={30} />
      </button>
    </div>
  );
}
