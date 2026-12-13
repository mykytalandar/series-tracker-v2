import { Astroid, Sun } from "lucide-react";
import ThemeSwitcher from "../../ThemeSwitcher/ThemeSwitcher";

export default function SidebarFooter() {
  return (
    <>
      <div className="flex flex-col py-5">
        <div className="p-4">
          <div className="flex items-center justify-between ml-[25px]">
            <div className="flex items-center gap-[20px]">
              <Sun size={20} />
              <span className="text-lg font-semibold">Theme</span>
            </div>
            <ThemeSwitcher variant="sidebar" />
          </div>
        </div>
      </div>

      <div
        className="
          relative overflow-hidden
          flex justify-between items-center gap-[10px] 
          mt-[20px] p-3
          bg-surface-hover rounded-[15px]
        "
      >
        <div
          className="
            before:absolute before:bottom-[-90px] before:right-[-70px]
            before:bg-primary-soft before:size-[170px]  before:rounded-[50%]
          "
        />
        <Astroid
          size={40}
          fill="#6366F1"
          strokeWidth={1}
          className="text-primary"
        />
        <div className="flex flex-col">
          <span className="text-lg font-bold z-10">Track.Organize.Enjoy</span>
          <span className="text-text-secondary font-medium z-10">
            Your personal series tracker.
          </span>
        </div>
      </div>
    </>
  );
}
