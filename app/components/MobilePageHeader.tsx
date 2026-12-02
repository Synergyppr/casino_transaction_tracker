import { Menu } from "lucide-react";

export function MobilePageHeader({
  title,
  sidebarOpen,
  onOpen,
}: {
  title: string;
  sidebarOpen: boolean;
  onOpen: () => void;
}) {
  return (
    <header className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-[#080c14] px-4 py-4 text-[#dde2ec] lg:hidden">
      <button
        type="button"
        aria-label="Open navigation"
        aria-expanded={sidebarOpen}
        onClick={onOpen}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded border border-white/15 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <Menu size={19} aria-hidden="true" />
      </button>
      <h1 className="text-sm font-semibold">{title}</h1>
    </header>
  );
}
