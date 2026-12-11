import { Clapperboard, X } from "lucide-react";

type Props = {
  onClose: () => void;
};

export default function SidebarHeader({ onClose }: Props) {
  return (
    <div className="flex row justify-between items-center">
      <div className="flex gap-[10px] items-center">
        <div className="bg-black w-[40px] h-[40px] rounded-[10px] flex justify-center items-center">
          <Clapperboard className="text-primary" />
        </div>
        <span className="text-xl font-bold">
          Series <br />
          Tracker
        </span>
      </div>
      <button onClick={onClose}>
        <X size={30} />
      </button>
    </div>
  );
}
