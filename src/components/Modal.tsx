"use client";

import { useEffect, useRef } from "react";

/** Accessible modal built on native <dialog>: focus trapping, Esc to close, focus restore. */
export function Modal({
  open,
  onClose,
  label,
  children,
  variant = "center",
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  variant?: "center" | "drawer";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      lastFocus.current = document.activeElement;
      d.showModal();
      window.__lenis?.stop();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handle = () => {
      window.__lenis?.start();
      (lastFocus.current as HTMLElement | null)?.focus?.();
      onClose();
    };
    d.addEventListener("close", handle);
    return () => d.removeEventListener("close", handle);
  }, [onClose]);

  const pos =
    variant === "drawer"
      ? "ml-auto mr-0 h-[100dvh] max-h-[100dvh] w-full max-w-md rounded-none sm:rounded-l-3xl"
      : "m-auto w-[min(94vw,980px)] max-h-[92dvh] rounded-3xl";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className={`${pos} overflow-hidden border border-gold/25 bg-[#220d14] p-0 text-ivory shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm`}
    >
      {open && (
        <div className="relative h-full max-h-[inherit] overflow-y-auto overscroll-contain" data-lenis-prevent>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
