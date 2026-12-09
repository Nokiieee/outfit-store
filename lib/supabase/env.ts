// The two Supabase settings, read from .env.local. Both are safe to show
// in the browser (that's what NEXT_PUBLIC_ means): Supabase's security
// rules protect the data, not the key.

/** The project's address, like https://abcdefgh.supabase.co */
export function supabaseUrl(): string {
  return required(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    "NEXT_PUBLIC_SUPABASE_URL",
  );
}

/** The project's publishable key, starting with sb_publishable_ */
export function supabaseKey(): string {
  return required(
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  );
}

// A missing setting fails with a message that says how to fix it, instead
// of a confusing error from deep inside Supabase.
function required(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(
      `${name} is missing. Add it to .env.local (in the project folder, next to package.json) with the value from your Supabase project's "Connect" dialog, then restart npm run dev.`,
    );
  }
  return value;
}
