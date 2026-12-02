"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

function getScrolledPanels() {
  return Array.from(document.querySelectorAll<HTMLElement>("main, main *"))
    .filter((element) => element.scrollTop > 0 && !element.closest('[role="dialog"]'));
}

export function ScrollToTop() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    function updateVisibility() {
      frame = 0;
      setVisible(window.scrollY > 240 || getScrolledPanels().some((panel) => panel.scrollTop > 240));
    }
    function handleScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateVisibility);
    }
    handleScroll();
    document.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  function scrollToTop() {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
    getScrolledPanels().forEach((panel) => panel.scrollTo({ top: 0, behavior }));
  }

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-accent/30 bg-card px-4 text-sm font-medium text-foreground shadow-lg transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <ArrowUp size={17} aria-hidden="true" />
      <span className="hidden sm:inline">Back to top</span>
    </button>
  );
}
