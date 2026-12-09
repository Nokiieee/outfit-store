import type { Metadata } from "next";
import { signIn } from "@/app/auth/actions";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <>
      <h1 className="text-center text-[1.75rem] leading-tight font-bold tracking-[-0.02em]">
        Sign in
      </h1>
      <AuthForm mode="sign-in" action={signIn} />
    </>
  );
}
