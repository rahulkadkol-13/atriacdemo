import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { authOptions } from "@/lib/auth";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="mt-2 text-sm text-white/60">Sign in with your Google account to continue.</p>
        <GoogleSignInButton callbackUrl="/" />
        <p className="mt-4 text-xs text-white/50">
          Admin access is granted based on your account role. Non-admin users are redirected to public pages.
        </p>
      </div>
    </main>
  );
}
