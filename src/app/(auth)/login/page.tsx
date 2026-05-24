import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/infrastructure/auth/config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { LoginForm } from "@/presentation/auth/components/LoginForm";

export const metadata: Metadata = { title: "Sign In" };

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/");

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground font-bold text-lg mb-4">
          CA
        </div>
        <h1 className="text-2xl font-bold text-foreground">CryptoAnalyzer</h1>
        <p className="text-muted-foreground text-sm mt-1">Professional trading analysis platform</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
