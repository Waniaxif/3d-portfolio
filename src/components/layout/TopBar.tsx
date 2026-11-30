import { profile } from "@/data/profile";

export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-[5] flex justify-between px-7 pb-5 pt-[calc(20px+env(safe-area-inset-top))] text-[13px] uppercase tracking-[.14em]">
      <span>{profile.name}</span>
      <span className="text-mute">{profile.role}</span>
    </header>
  );
}
