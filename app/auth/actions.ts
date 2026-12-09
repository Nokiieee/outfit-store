"use server";

// Sign up, sign in and sign out. These run on the server: the forms send
// the email and password here, and Supabase saves the sign-in in cookies.

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** What a sign-in or sign-up form shows after a failed try. */
export type AuthState = {
  /** What was typed, so the boxes keep it after an error. (Never the
   *  password: that box is always emptied.) */
  values: { name: string; email: string };
  errors: { name?: string; email?: string; password?: string; form?: string };
};

const MIN_PASSWORD_LENGTH = 8;
const MAX_NAME_LENGTH = 80;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Where each action sends the shopper when it works. Both pages are ones
// proxy.ts never redirects at that moment: the home page never, and the
// sign-in page not for someone who just signed out. A redirect to a page
// the proxy redirects again breaks signing in (see proxy.ts).
const AFTER_SIGN_IN = "/";
const AFTER_SIGN_OUT = "/sign-in";

function readForm(formData: FormData) {
  return {
    // Spaces at the ends removed, and runs of spaces inside squeezed to one.
    name: String(formData.get("name") ?? "").trim().replace(/\s+/g, " "),
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  };
}

export async function signIn(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const { email, password } = readForm(formData);
  const values = { name: "", email };

  const errors: AuthState["errors"] = {};
  if (!email) errors.email = "Enter your email.";
  if (!password) errors.password = "Enter your password.";
  if (errors.email || errors.password) return { values, errors };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    // The same message whether the email or the password is wrong, so the
    // form doesn't reveal which emails have accounts.
    const message =
      error.code === "invalid_credentials"
        ? "Wrong email or password."
        : otherError(error.code);
    return { values, errors: { form: message } };
  }

  redirect(AFTER_SIGN_IN);
}

export async function signUp(
  _previous: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const { name, email, password } = readForm(formData);
  const values = { name, email };

  const errors: AuthState["errors"] = {};
  if (!name) errors.name = "Enter your name.";
  else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Keep it under ${MAX_NAME_LENGTH} characters.`;
  }
  if (!email) errors.email = "Enter your email.";
  else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter an email like name@example.com.";
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (errors.name || errors.email || errors.password) return { values, errors };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    // Saved with the account as `full_name` in its user_metadata, the same
    // place Google and GitHub sign-ins put a name.
    options: { data: { full_name: name } },
  });
  if (error) {
    if (error.code === "user_already_exists" || error.code === "email_exists") {
      return {
        values,
        errors: { email: "That email already has an account. Sign in instead." },
      };
    }
    if (error.code === "weak_password") {
      return { values, errors: { password: "Choose a harder-to-guess password." } };
    }
    if (error.code === "email_address_invalid") {
      return { values, errors: { email: "Enter a real email address." } };
    }
    return { values, errors: { form: otherError(error.code) } };
  }

  // With "Confirm email" off in Supabase, a new account is signed in right
  // away. If someone turns it back on, there's no sign-in yet: say so.
  if (!data.session) {
    return {
      values,
      errors: {
        form: "Your account was created. Check your email to confirm it, then sign in.",
      },
    };
  }

  redirect(AFTER_SIGN_IN);
}

export async function signOut() {
  const supabase = await createClient();
  // "local": sign out in this browser only, not on the shopper's other
  // devices. Supabase clears this browser's sign-in before it even
  // contacts its server, so the cookies are gone even if that fails.
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) console.error(`Signing out failed: ${error.code} ${error.message}`);
  redirect(AFTER_SIGN_OUT);
}

function otherError(code: string | undefined): string {
  if (code === "over_request_rate_limit") {
    return "Too many tries. Wait a minute, then try again.";
  }
  return "Something went wrong. Please try again.";
}
