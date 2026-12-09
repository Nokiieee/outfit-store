import type { Metadata } from "next";
import { signUp } from "@/app/auth/actions";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage() {
  return (
    <>
      <h1 className="text-center text-[1.75rem] leading-tight font-bold tracking-[-0.02em]">
        Create an account
      </h1>
      <AuthForm mode="sign-up" action={signUp} />
    </>
  );
}
