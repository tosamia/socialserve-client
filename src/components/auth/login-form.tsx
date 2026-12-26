"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2, Mail, Lock } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { loginSchema, type LoginValues } from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
      <path fill="#4285F4" d="M21.805 10.023h-9.18v3.955h5.273c-.227 1.2-.91 2.216-1.936 2.9v2.41h3.127c1.83-1.686 2.886-4.17 2.886-7.12 0-.686-.062-1.345-.17-1.145z" />
      <path fill="#34A853" d="M12.625 22c2.618 0 4.814-.868 6.418-2.35l-3.127-2.41c-.868.582-1.977.927-3.291.927-2.532 0-4.677-1.709-5.441-4.005H4.018v2.487A9.622 9.622 0 0 0 12.625 22z" />
      <path fill="#FBBC05" d="M7.184 14.162a5.785 5.785 0 0 1 0-3.695V7.98H4.018a9.622 9.622 0 0 0 0 8.668l3.166-2.486z" />
      <path fill="#EA4335" d="M12.625 6.382c1.423 0 2.7.489 3.705 1.448l2.777-2.777C17.434 3.327 15.239 2.25 12.625 2.25A9.622 9.622 0 0 0 4.018 7.98l3.166 2.487c.764-2.296 2.909-4.085 5.441-4.085z" />
    </svg>
  );
}

type LoginFormProps = {
  callbackUrl: string;
  googleEnabled: boolean;
  oauthError?: string;
};

export function LoginForm({ callbackUrl, googleEnabled, oauthError }: LoginFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (!oauthError) return;
    if (oauthError === "account_not_linked") {
      toast.error(
        "An account with this email already exists. Sign in with your password first to keep your account secure."
      );
    } else if (oauthError === "access_denied") {
      toast.error("Google sign-in was cancelled. Please try again or use email and password.");
    } else if (oauthError !== "google") {
      toast.error(`Google sign-in failed (${oauthError}). Please try again or use email and password.`);
    } else {
      toast.error("Google sign-in failed. Please try again or use email and password.");
    }
  }, [oauthError]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      const { error } = await authClient.signIn.email({
        email: values.email,
        password: values.password,
        callbackURL: callbackUrl,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      toast.success("Welcome back to SocialServe.");
      router.push(callbackUrl);
      router.refresh();
    } catch {
      toast.error("Could not log in right now. Please try again.");
    }
  };

  const handleGoogle = async () => {
    if (!googleEnabled) {
      toast.error("Google sign-in is not configured on the server.");
      return;
    }
    setGoogleLoading(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: callbackUrl,
        errorCallbackURL: "/login?error=google",
      });
      if (error) {
        toast.error(error.message || "Google sign-in could not be started. Please try again.");
      }
    } catch {
      toast.error("Google sign-in could not be started. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const busy = isSubmitting || googleLoading;

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8 space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Log in</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Welcome back</h2>
        <p className="text-sm leading-7 text-muted-foreground">
          Enter your details to access your SocialServe account and continue making an impact.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-12 w-full justify-center gap-3"
        onClick={handleGoogle}
        disabled={busy || !googleEnabled}
        title={!googleEnabled ? "Google OAuth credentials are not configured on the authentication server." : undefined}
      >
        {googleLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
        Continue with Google
      </Button>
      {!googleEnabled ? (
        <p className="mt-3 text-xs leading-5 text-muted-foreground">
          Google sign-in is not configured on the server yet.
        </p>
      ) : null}

      <div className="my-7 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">or continue with email</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="pl-10"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
          </div>
          {errors.email ? <p className="text-sm text-destructive">{errors.email.message}</p> : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="pl-10 pr-11"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password ? <p className="text-sm text-destructive">{errors.password.message}</p> : null}
        </div>

        <Button type="submit" className="h-12 w-full" disabled={busy}>
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-muted-foreground">
        New to SocialServe?{" "}
        <Link href="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
