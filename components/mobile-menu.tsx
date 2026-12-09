"use client";

import { Menu, X } from "lucide-react";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import type { NavItem } from "@/lib/navigation";
import { ActiveNavLinks } from "./active-nav-links";
import { NavLinks } from "./nav-links";

type MobileMenuProps = {
  items: NavItem[];
  /** The account rows under the links, made on the server (they need to
   *  know who's signed in). */
  account: ReactNode;
};

/**
 * The phone menu, below 64rem. The button opens a panel that drops down
 * under the header. Escape, the button again, or picking a link closes it.
 */
export function MobileMenu({ items, account }: MobileMenuProps) {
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
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="icon-btn"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden="true" className="size-6" strokeWidth={1.75} />
        )}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <nav
        id="mobile-menu"
        aria-label="Main"
        data-open={open}
        className="menu-panel absolute inset-x-0 top-full border-t border-line bg-white shadow-[0_1.25rem_2rem_-1rem_rgb(18_20_23/0.25)]"
      >
        <div className="shell py-2">
          <Suspense
            fallback={<NavLinks items={items} layout="menu" onNavigate={close} />}
          >
            <ActiveNavLinks items={items} layout="menu" onNavigate={close} />
          </Suspense>
          {/* The header hides its account button on phones, so the
              account lives here too. Following a link or signing out
              closes the menu. */}
          <div
            className="border-t border-line"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a, button[type=submit]")) {
                close();
              }
            }}
          >
            {account}
          </div>
        </div>
      </nav>
    </div>
  );
}
