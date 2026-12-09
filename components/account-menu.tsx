"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { signOut } from "@/app/auth/actions";
import { signInPath } from "@/lib/next-path";

/** Only what the browser needs to show: never the account's id. */
export type AccountUser = { name: string | null; email: string };

/**
 * The header's account button for a signed-in shopper: a round initial
 * (from the name, or the email if there's no name). It opens a small
 * panel with who's signed in and a Sign out button. Escape, a click
 * outside or tabbing away closes it.
 */
export function AccountMenu({ user }: { user: AccountUser }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const initial = (user.name ?? user.email).trim().charAt(0).toUpperCase();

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
        className="icon-btn"
      >
        <span
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-full border-[1.5px] border-ink bg-white text-sm font-semibold"
        >
          {initial}
        </span>
        <span className="sr-only">Account</span>
      </button>

      {open ? (
        <div
          id={panelId}
          className="pop-panel absolute top-full right-0 z-30 mt-1 w-72 rounded-md border border-line bg-white p-1.5 shadow-[0_1rem_1.75rem_-0.75rem_rgb(18_20_23/0.25)]"
        >
          <div className="border-b border-line px-3 pt-2 pb-3">
            <SignedInAs user={user} />
          </div>
          <SignOutForm
            className="pt-1.5"
            buttonClassName="flex h-10 w-full items-center gap-3 rounded-[0.125rem] px-3 text-sm hover:bg-mist"
          />
        </div>
      ) : null}
    </div>
  );
}

/** The phone menu's account rows: who's signed in and Sign out, or a
 *  Sign in link. */
export function MenuAccount({ user }: { user: AccountUser | null }) {
  if (!user) {
    return (
      <SignInLink className="flex h-14 items-center text-lg font-semibold">
        Sign in
      </SignInLink>
    );
  }
  return (
    <div className="pt-4 pb-1">
      <SignedInAs user={user} />
      <SignOutForm
        className="mt-2"
        buttonClassName="flex h-12 items-center gap-3 text-lg font-semibold"
      />
    </div>
  );
}

/** A link to the sign-in page that comes back to this page afterwards. */
export function SignInLink({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <Link href={signInPath(pathname ?? "/")} className={className}>
      {children}
    </Link>
  );
}

function SignedInAs({ user }: { user: AccountUser }) {
  return (
    <>
      <p className="text-xs text-ink-soft">Signed in as</p>
      {user.name ? (
        <p className="mt-1 text-sm font-semibold break-words">{user.name}</p>
      ) : null}
      <p
        className={`mt-0.5 text-sm break-all ${user.name ? "text-ink-soft" : "font-semibold"}`}
      >
        {user.email}
      </p>
    </>
  );
}

/** Signs out and comes back to this page, now signed out. */
function SignOutForm({
  className,
  buttonClassName,
}: {
  className: string;
  buttonClassName: string;
}) {
  const pathname = usePathname();
  return (
    <form action={signOut} className={className}>
      <input type="hidden" name="next" value={pathname ?? "/"} />
      <SignOutButton className={buttonClassName} />
    </form>
  );
}

/** The Sign out button. `useFormStatus` knows when its form is being sent,
 *  so it can say "Signing out…" while it waits. */
function SignOutButton({ className }: { className: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={`${className} disabled:cursor-wait disabled:opacity-70`}
    >
      <LogOut aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
