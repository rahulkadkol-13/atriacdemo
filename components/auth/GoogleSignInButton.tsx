"use client";

import { signIn } from "next-auth/react";

type GoogleSignInButtonProps = {
  callbackUrl: string;
};

export function GoogleSignInButton({ callbackUrl }: GoogleSignInButtonProps) {
  return (
    <button
      onClick={() => signIn("google", { callbackUrl })}
      className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-100"
    >
      <span className="text-lg">G</span>
      Sign in with Google
    </button>
  );
}