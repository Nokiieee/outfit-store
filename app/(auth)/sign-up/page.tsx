import type { Metadata } from "next";
import { Suspense } from "react";
import { signUp } from "@/app/auth/actions";
import { AuthForm, AuthFormSkeleton } from "@/components/auth-form";
import { safeNextPath } from "@/lib/next-path";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <>
      <h1 className="text-center text-[1.75rem] leading-tight font-bold tracking-[-0.02em]">
        Create an account
      </h1>
      <Suspense fallback={<AuthFormSkeleton fields={3} />}>
        {searchParams.then((params) => (
          <AuthForm mode="sign-up" action={signUp} next={safeNextPath(params.next)} />
        ))}
      </Suspense>
    </>
  );
}
