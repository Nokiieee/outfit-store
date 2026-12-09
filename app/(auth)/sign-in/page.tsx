import type { Metadata } from "next";
import { Suspense } from "react";
import { signIn } from "@/app/auth/actions";
import { AuthForm, AuthFormSkeleton } from "@/components/auth-form";
import { safeNextPath } from "@/lib/next-path";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <>
      <h1 className="text-center text-[1.75rem] leading-tight font-bold tracking-[-0.02em]">
        Sign in
      </h1>
      {/* The form needs `next` from the address (/sign-in?next=/shop),
          so it waits inside <Suspense>. The heading shows right away. */}
      <Suspense fallback={<AuthFormSkeleton fields={2} />}>
        {searchParams.then((params) => (
          <AuthForm mode="sign-in" action={signIn} next={safeNextPath(params.next)} />
        ))}
      </Suspense>
    </>
  );
}
