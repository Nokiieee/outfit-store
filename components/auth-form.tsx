"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "@/app/auth/actions";

type Mode = "sign-in" | "sign-up";

type AuthFormProps = {
  mode: Mode;
  /** The server action to send the form to: signIn or signUp. */
  action: (state: AuthState, formData: FormData) => Promise<AuthState>;
  /** Where to go after it works, already checked to be a page on this site. */
  next: string;
};

const text = {
  "sign-in": {
    submit: "Sign in",
    pending: "Signing in…",
    password: "current-password",
    switchQuestion: "New to Wearly?",
    switchLink: "Create an account",
    switchPath: "/sign-up",
  },
  "sign-up": {
    submit: "Create account",
    pending: "Creating account…",
    password: "new-password",
    switchQuestion: "Already have an account?",
    switchLink: "Sign in",
    switchPath: "/sign-in",
  },
} as const;

const emptyState: AuthState = { values: { name: "", email: "" }, errors: {} };

/**
 * The form on the sign-in page (email, password) and the sign-up page
 * (name, email, password).
 *
 * `useActionState` sends the form to the server action and gives back
 * what it returned: the mistakes to show under the fields. While it waits,
 * `pending` is true and the button says "Signing in…". When it works, the
 * server action moves the shopper on to the next page by itself.
 *
 * The browser's own checks are off (`noValidate`), so every mistake shows
 * the same way: in red under its field, from the server.
 */
export function AuthForm({ mode, action, next }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(action, emptyState);
  const t = text[mode];
  const switchHref =
    next === "/" ? t.switchPath : `${t.switchPath}?next=${encodeURIComponent(next)}`;

  return (
    <>
      <form action={formAction} noValidate className="mt-8 space-y-5">
        <input type="hidden" name="next" value={next} />
        {mode === "sign-up" ? (
          <Field
            label="Name"
            name="name"
            type="text"
            autoComplete="name"
            defaultValue={state.values.name}
            error={state.errors.name}
          />
        ) : null}
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values.email}
          error={state.errors.email}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={t.password}
          hint={mode === "sign-up" ? "At least 8 characters." : undefined}
          error={state.errors.password}
        />

        {state.errors.form ? (
          <p
            role="alert"
            className="rounded-[0.375rem] bg-danger/8 px-4 py-3 text-sm text-danger"
          >
            {state.errors.form}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? t.pending : t.submit}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        {t.switchQuestion}{" "}
        <Link href={switchHref} className="font-semibold text-ink hover:underline">
          {t.switchLink}
        </Link>
      </p>
    </>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type: string;
  autoComplete: string;
  defaultValue?: string;
  hint?: string;
  error?: string;
};

/** A label, a text box, and a hint or mistake under it. The box points to
 *  the text under it (`aria-describedby`), so screen readers read it too. */
function Field({ label, name, type, autoComplete, defaultValue, hint, error }: FieldProps) {
  const noteId = `${name}-note`;
  const note = error ?? hint;

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className="mt-2 block h-12 w-full rounded-[0.125rem] border border-line bg-white px-4 text-[0.9375rem] transition-colors duration-150 ease-out hover:border-ink-soft focus-visible:border-ink focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-ink aria-invalid:border-danger aria-invalid:focus-visible:outline-danger motion-reduce:transition-none"
      />
      {note ? (
        <p
          id={noteId}
          className={`mt-2 text-sm ${error ? "text-danger" : "text-ink-soft"}`}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}

/** Pale blocks in the form's shape, shown for a moment while the page
 *  reads its address. `fields`: how many boxes the form has. */
export function AuthFormSkeleton({ fields }: { fields: number }) {
  return (
    <div className="mt-8">
      <p role="status" className="sr-only">
        Loading form
      </p>
      <div aria-hidden="true" className="space-y-5">
        {Array.from({ length: fields }, (_, i) => (
          <div key={i}>
            <div className="h-4 w-20 rounded-sm bg-tile" />
            <div className="mt-2 h-12 rounded-[0.125rem] bg-tile" />
          </div>
        ))}
        <div className="h-12 rounded-[0.125rem] bg-tile" />
      </div>
    </div>
  );
}
