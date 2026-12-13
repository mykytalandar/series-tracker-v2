import { X } from "lucide-react";
import Logo from "../../shared/Logo/Logo";

type Props = {
  onClose: () => void;
};

export default function SidebarHeader({ onClose }: Props) {
  return (
    <div className="flex row justify-between items-center">
      <div className="flex gap-[10px] items-center">
        <Logo size={30} />
        <span className="text-lg font-extrabold leading-none">
          Series <br /> Tracker
        </span>
      </div>
      <button onClick={onClose}>
        <X size={30} />
      </button>
    </div>
  );
}
