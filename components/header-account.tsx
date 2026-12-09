import { User } from "lucide-react";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { AccountMenu, MenuAccount, type AccountUser } from "./account-menu";

// Who's signed in is only known when a page is asked for, so these sit
// inside <Suspense> in the header: the rest of the header (and the page)
// shows right away, and these fill in a moment later.

/** The header's account spot: the initial and its menu when signed in,
 *  or a person icon that goes to sign in. */
export async function HeaderAccount() {
  const user = await getUser();
  if (!user) {
    return (
      <Link href="/sign-in" className="icon-btn">
        <User aria-hidden="true" className="size-5" strokeWidth={1.75} />
        <span className="sr-only">Sign in</span>
      </Link>
    );
  }
  return <AccountMenu user={forBrowser(user)} />;
}

/** Shown for a moment while HeaderAccount loads: the person icon, same
 *  size, so nothing jumps. */
export function HeaderAccountFallback() {
  return (
    <span aria-hidden="true" className="icon-btn">
      <User className="size-5" strokeWidth={1.75} />
    </span>
  );
}

/** The phone menu's account rows. */
export async function MenuAccountRows() {
  const user = await getUser();
  return <MenuAccount user={user ? forBrowser(user) : null} />;
}

function forBrowser(user: { name: string | null; email: string }): AccountUser {
  return { name: user.name, email: user.email };
}
