"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Camera, Loader2, Mail, ShieldCheck, UserRound, BadgeCheck, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { profileSchema, type ProfileValues } from "@/lib/validators/profile";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ProfileUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

function initials(name?: string | null, email?: string | null) {
  const source = (name || email || "U").trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function ProfileView({ user }: { user: ProfileUser }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name || "",
      image: user.image || "",
    },
  });

  const watchedName = watch("name");
  const watchedImage = watch("image");

  const previewImage = useMemo(() => {
    const value = (watchedImage || "").trim();
    if (!/^https?:\/\//i.test(value)) return undefined;
    return value;
  }, [watchedImage]);

  const onSubmit = async (values: ProfileValues) => {
    setServerError(null);
    const name = values.name.trim();
    const image = values.image.trim();

    const { error } = await authClient.updateUser({
      name,
      image: image || "",
    });

    if (error) {
      const message = error.message || "Could not update your profile. Please try again.";
      setServerError(message);
      toast.error(message);
      return;
    }

    toast.success("Profile updated successfully.");
    reset({ name, image });
    router.refresh();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 max-w-2xl">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          <UserRound className="h-4 w-4" />
          Your account
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Profile</h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Manage your personal details and keep your SocialServe presence warm and recognizable across the community.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
        <Card className="overflow-hidden border-white/70 bg-white/82 shadow-[0_22px_55px_-28px_rgba(18,61,50,0.22)] backdrop-blur-sm dark:border-border/70 dark:bg-card/85">
          <div className="h-28 bg-gradient-to-br from-[#123D32] via-primary/70 to-[#D9F36A]/50" />
          <CardContent className="-mt-12 p-6">
            <Avatar className="h-24 w-24 border-4 border-card shadow-sm ring-1 ring-border/60">
              <AvatarImage src={previewImage || user.image || undefined} alt={watchedName || user.name || "User avatar"} />
              <AvatarFallback className="bg-primary/10 text-xl text-primary">{initials(watchedName || user.name, user.email)}</AvatarFallback>
            </Avatar>

            <div className="mt-4">
              <p className="font-display text-2xl font-semibold tracking-tight text-foreground text-balance">
                {watchedName?.trim() || user.name || "SocialServe member"}
              </p>
              <p className="mt-1 break-words text-sm text-muted-foreground">{user.email}</p>
            </div>

            <div className="mt-6 space-y-4 border-t border-border/70 pt-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Email address</p>
                  <p className="mt-1 break-words text-sm font-medium text-foreground">{user.email}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Read-only on this page.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Account security</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">Your sign-in and email are managed by your authentication method.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BadgeCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Community profile</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">Your name and photo help organizers and volunteers recognize you.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/70 bg-white/82 shadow-[0_18px_45px_-24px_rgba(18,61,50,0.16)] backdrop-blur-sm dark:border-border/70 dark:bg-card/85">
          <CardHeader className="border-b border-border/70 pb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
              <Camera className="h-6 w-6" />
            </div>
            <div className="pt-2">
              <CardTitle className="font-display text-2xl sm:text-3xl">Personal information</CardTitle>
              <CardDescription className="mt-2 max-w-2xl leading-7">
                Update your display name and profile photo URL. Changes are saved to your SocialServe account and reflected across the app.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div className="space-y-2">
                <Label htmlFor="name">Full name *</Label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="Your full name"
                    className="pl-10"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                  />
                </div>
                {errors.name ? <p className="text-sm text-destructive">{errors.name.message}</p> : <p className="text-xs text-muted-foreground">This name appears on your profile and account menu.</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Photo URL</Label>
                <div className="relative">
                  <Camera className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="image"
                    type="url"
                    placeholder="https://example.com/your-photo.jpg"
                    className="pl-10"
                    aria-invalid={!!errors.image}
                    {...register("image")}
                  />
                </div>
                <p className="text-xs leading-5 text-muted-foreground">
                  Use a public image URL (http/https). Leave empty to remove your photo. The avatar preview updates as you type.
                </p>
                {errors.image ? <p className="text-sm text-destructive">{errors.image.message}</p> : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email-readonly">Email (read-only)</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email-readonly" value={user.email || ""} readOnly disabled className="pl-10" />
                </div>
                <p className="text-xs text-muted-foreground">Email changes are not available from this page.</p>
              </div>

              {serverError ? (
                <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive" role="alert">
                  {serverError}
                </div>
              ) : null}

              <div className="flex flex-col-reverse gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Button asChild variant="ghost" className="w-full justify-center sm:w-auto">
                  <Link href="/"><ArrowLeft className="h-4 w-4" /> Back home</Link>
                </Button>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting || !isDirty}
                    onClick={() => {
                      setServerError(null);
                      reset({ name: user.name || "", image: user.image || "" });
                    }}
                  >
                    Cancel changes
                  </Button>
                  <Button type="submit" disabled={isSubmitting || !isDirty} className="sm:min-w-[150px]">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                      </>
                    ) : (
                      "Save changes"
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
