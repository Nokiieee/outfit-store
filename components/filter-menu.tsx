"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type FilterMenuProps = {
  label: string;
  /** The current choice, shown after the label: "Color: Black". */
  value?: string;
  /** Which edge of the button the panel lines up with. */
  align?: "start" | "end";
  /** The options: a list of links, made on the server. */
  children: ReactNode;
};

/**
 * A drop-down in the shop's filter bar. The button opens a panel of
 * links. Escape, a click outside, tabbing away or picking an option
 * closes it. The panel is only in the page while it's open, so its links
 * start loading the moment it opens, not before.
 */
export function FilterMenu({
  label,
  value,
  align = "start",
  children,
}: FilterMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="flex h-10 items-center gap-1.5 text-sm font-semibold whitespace-nowrap"
      >
        <span>
          {label}
          {value ? (
            <span className="font-normal text-ink-soft">{`: ${value}`}</span>
          ) : null}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div
          id={panelId}
          onClick={(event) => {
            // Picking an option: close, and keep focus on the button.
            if ((event.target as HTMLElement).closest("a")) {
              setOpen(false);
              buttonRef.current?.focus();
            }
          }}
          className={`pop-panel absolute top-full z-30 mt-1 w-max min-w-52 rounded-md border border-line bg-white p-1.5 shadow-[0_1rem_1.75rem_-0.75rem_rgb(18_20_23/0.25)] ${align === "end" ? "right-0" : "left-0"}`}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
