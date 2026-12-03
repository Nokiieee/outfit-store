"use client";

import { useState } from "react";

/**
 * The newsletter signup. There's no newsletter service yet, so submitting
 * sends nothing anywhere: it only says so, honestly. When a service is
 * connected, the submit handler is the one place to change.
 */
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full md:max-w-md">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        className="flex"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="h-12 min-w-0 flex-1 rounded-l-sm border border-r-0 border-line bg-white px-4 text-sm placeholder:text-ink-soft focus-visible:outline-offset-0"
        />
        <button type="submit" className="btn btn-solid rounded-l-none">
          Subscribe
        </button>
      </form>
      <p aria-live="polite" className="mt-3 text-sm text-ink-soft empty:hidden">
        {submitted
          ? "Thanks! The newsletter isn’t live yet, so your email wasn’t sent or saved."
          : ""}
      </p>
    </div>
  );
}
