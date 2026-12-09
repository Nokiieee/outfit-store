import Link from "next/link";
import type { ReactNode } from "react";

// The frame around the sign-in and sign-up pages: just the WEARLY
// wordmark (in the store header's style) close to the top left corner,
// and a white card in the middle of a pale blue page. No menu or footer,
// so nothing pulls attention away from the form.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-mist">
      {/* Not in the centered page column like the store header: the
          wordmark sits near the corner of the window, 20px in on phones
          and 40px from 768px up. */}
      <header className="flex h-20 items-center px-5 md:px-10">
        <Link
          href="/"
          aria-label="Wearly home"
          className="text-[1.375rem] leading-none font-semibold tracking-[0.32em] uppercase"
        >
          Wearly
        </Link>
      </header>
      <main
        id="main"
        className="flex flex-1 items-start justify-center px-5 pt-6 pb-16 sm:items-center sm:pt-0 sm:pb-28"
      >
        <div className="w-full max-w-[30rem] rounded-xl border border-line bg-white px-6 py-10 sm:px-12 sm:py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
