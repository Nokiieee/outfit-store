"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { CategoryIndexEntry } from "@/lib/products";
import { ActiveCategoryIndex } from "./active-category-index";
import { CategoryIndex } from "./category-index";

/**
 * The phone menu. The button opens a panel that feeds down from the
 * header one printed line at a time. Escape or picking a category closes it.
 */
export function MobileMenu({ items }: { items: CategoryIndexEntry[] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="overstrike -mr-2 flex h-11 min-w-16 items-center justify-end px-2 text-[0.9375rem] font-semibold tracking-[0.04em] uppercase font-stretch-semi-condensed"
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav
        id="mobile-menu"
        aria-label="Categories"
        data-open={open}
        style={{ "--lines": items.length * 3 } as CSSProperties}
        className="feed perforated-bottom bars-from-paper absolute inset-x-0 top-full z-10 px-5"
      >
        <Suspense
          fallback={
            <CategoryIndex items={items} layout="stacked" onNavigate={close} />
          }
        >
          <ActiveCategoryIndex
            items={items}
            layout="stacked"
            onNavigate={close}
          />
        </Suspense>
      </nav>
    </div>
  );
}
