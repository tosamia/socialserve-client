import type { Metadata } from "next";
import { requireSession } from "@/lib/require-session";
import { ProfileView } from "@/components/profile/profile-view";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your SocialServe profile details.",
};

export default async function ProfilePage() {
  const session = await requireSession("/profile");
  const user = session.user;

  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" style={{ opacity: 0.35 }} />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ top: "10%", right: "-4%", opacity: 0.3 }} />
      <div className="relative">
        <ProfileView
          user={{
            name: user.name,
            email: user.email,
            image: user.image,
          }}
        />
      </div>
    </main>
  );
}
