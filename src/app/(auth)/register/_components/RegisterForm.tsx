"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { registerAction } from "@/server/actions/auth.actions";

type FormState = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type FieldError = Partial<Record<keyof FormState, string>>;

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FieldError>({});
  const [globalError, setGlobalError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function update(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      // Clear field error on change
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  function validate(): boolean {
    const next: FieldError = {};
    if (!form.name || form.name.trim().length < 2)
      next.name = "Name must be at least 2 characters";
    if (!form.email) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Invalid email address";
    if (!form.password || form.password.length < 8)
      next.password = "Password must be at least 8 characters";
    if (form.password !== form.confirmPassword)
      next.confirmPassword = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setGlobalError("");
    setIsLoading(true);

    try {
      const result = await registerAction({
        name: form.name,
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });

      if (!result.success) {
        if (result.field) {
          setErrors({ [result.field]: result.error });
        } else {
          setGlobalError(result.error);
        }
        return;
      }

      // Auto sign-in after successful registration
      const signInResult = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (signInResult?.error) {
        // Registration succeeded but auto-login failed — send to login
        router.push("/login");
      } else {
        router.push("/");
        router.refresh();
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {globalError && (
        <div className="rounded-lg bg-bearish-muted border border-bearish/30 px-4 py-3 text-sm text-bearish">
          {globalError}
        </div>
      )}

      {/* Name */}
      <Field
        id="name"
        label="Full name"
        type="text"
        autoComplete="name"
        value={form.name}
        onChange={update("name")}
        placeholder="Satoshi Nakamoto"
        error={errors.name}
      />

      {/* Email */}
      <Field
        id="email"
        label="Email address"
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={update("email")}
        placeholder="you@example.com"
        error={errors.email}
      />

      {/* Password */}
      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        value={form.password}
        onChange={update("password")}
        placeholder="Min. 8 characters"
        error={errors.password}
      />

      {/* Confirm password */}
      <Field
        id="confirmPassword"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        value={form.confirmPassword}
        onChange={update("confirmPassword")}
        placeholder="Repeat your password"
        error={errors.confirmPassword}
      />

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Creating account…" : "Create account"}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        By creating an account you agree to our Terms of Service and Privacy
        Policy.
      </p>
    </form>
  );
}

// ─── Reusable field ───────────────────────────────────────────────────────────

function Field({
  id,
  label,
  type,
  autoComplete,
  value,
  onChange,
  placeholder,
  error,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg border bg-input px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:ring-2 focus:ring-ring ${
          error ? "border-bearish" : "border-border"
        }`}
      />
      {error && <p className="text-xs text-bearish">{error}</p>}
    </div>
  );
}
