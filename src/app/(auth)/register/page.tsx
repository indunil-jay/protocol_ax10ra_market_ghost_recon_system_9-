import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { RegisterForm } from "./_components/RegisterForm";

export const metadata: Metadata = { title: "Create Account" };

export default async function RegisterPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/");

  return (
    <div className="w-full max-w-md">
      {/* Brand */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg mb-4">
          CA
        </div>
        <h1 className="text-2xl font-bold text-foreground">CryptoAnalyzer</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Professional trading analysis platform
        </p>
      </div>

      {/* Card */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-foreground mb-6">
          Create your account
        </h2>
        <RegisterForm />
      </div>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-primary hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}
