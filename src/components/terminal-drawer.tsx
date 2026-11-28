"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { CLOSE_TERMINAL_EVENT, FOCUS_TERMINAL_EVENT } from "@/lib/events";
import { Terminal } from "./terminal";

// The shell lives in a drawer instead of the hero, so the page reads as a product
// portfolio first. "/" from anywhere, the nav, the dock or the palette opens it.
// It stays mounted after the first open so the session history survives closing it.
export function TerminalDrawer() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const show = () => {
      setMounted(true);
      setOpen(true);
    };
    const hide = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t?.tagName === "INPUT" || t?.tagName === "TEXTAREA" || t?.isContentEditable;
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        show();
      } else if (e.key === "Escape") {
        hide();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(FOCUS_TERMINAL_EVENT, show);
    window.addEventListener(CLOSE_TERMINAL_EVENT, hide);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(FOCUS_TERMINAL_EVENT, show);
      window.removeEventListener(CLOSE_TERMINAL_EVENT, hide);
    };
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="drawer"
        role="dialog"
        aria-label="Interactive terminal"
        aria-hidden={!open}
        initial={{ opacity: 0, y: 24 }}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed inset-x-3 bottom-3 z-[75] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[min(42rem,calc(100vw-3rem))]"
        style={{ pointerEvents: open ? "auto" : "none", visibility: open ? "visible" : "hidden" }}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close the terminal"
          className="absolute -top-3 right-3 z-10 rounded-full border border-line bg-panel p-1 text-muted hover:text-phosphor"
        >
          <X className="h-3.5 w-3.5" />
        </button>
        <div className="rounded-lg bg-panel shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
          <Terminal />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
