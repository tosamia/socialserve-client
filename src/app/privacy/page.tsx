import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/shared/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How SocialServe collects, uses, and protects information for accounts, events, and Google sign-in.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Who we are and what this covers",
    paragraphs: [
      "SocialServe is a community events platform for discovering, creating, and joining social development events. This policy explains what data the website stores, why it is needed, and who processes it. It applies to socialserve-client.vercel.app and its API at socialserve-server.onrender.com.",
      "Contact the site administrator using the email address shown in the website footer for any privacy request or question.",
    ],
  },
  {
    heading: "2. Information we collect",
    paragraphs: [
      "We collect only the information needed to run accounts and events:",
    ],
    bullets: [
      "Account details: your name, email address, optional profile photo URL, and a salted password hash managed by BetterAuth (we never store your password in plain text).",
      "Google sign-in (if you choose it): your Google name, email address, email-verification status, profile picture, and the OAuth tokens required to keep you signed in. We never receive or store your Google password.",
      "Events you create: title, description, event type, location, date and time, thumbnail URL, and the organizer's name, email address, and optional photo URL.",
      "Events you join: the event you registered for, plus a snapshot of your name, email address, optional photo URL, and the event's details at the time you joined, used to show your joined events and prevent duplicate registrations.",
      "Session and technical data: an encrypted session cookie, a short-lived OAuth state cookie when you sign in with Google, a short-lived JWT used to authorize API requests, and standard request metadata such as IP address and user agent that BetterAuth may associate with a session.",
      "Theme preference: your light/dark theme choice is stored locally in your own browser (localStorage) and is not sent to our servers.",
    ],
  },
  {
    heading: "3. How we use your information",
    paragraphs: [
      "We use this information to authenticate you, display your profile, let you create and manage events you own, let you join events once, show which events you have joined, enforce ownership and duplicate-join rules on the server, and keep the service secure.",
      "The organizer's email address is displayed on public event detail pages so attendees can reach out about the event. Other attendees' email addresses are not shown on public event pages.",
      "We do not sell your personal information, send marketing emails, or run third-party advertising or analytics trackers.",
    ],
  },
  {
    heading: "4. Service providers and sharing",
    paragraphs: [
      "Your data is stored in MongoDB Atlas and processed by the following hosting providers, each only to the extent needed to operate SocialServe:",
    ],
    bullets: [
      "Vercel — hosts the Next.js frontend and proxies authentication requests.",
      "Render — hosts the Express API and BetterAuth service, the only component with direct database access.",
      "MongoDB Atlas — stores account, session, event, and registration records with TLS and authentication enabled.",
      "Google — only when you actively choose \"Continue with Google\"; Google's own privacy policy governs its handling of your Google account.",
    ],
  },
  {
    heading: "5. Cookies, JWTs, and browser storage",
    paragraphs: [
      "SocialServe sets a Secure, HttpOnly, SameSite=Lax session cookie (__Secure-better-auth.session_token) with a 7-day lifetime so you stay signed in, and a short-lived Secure, HttpOnly, SameSite=Lax state cookie (__Secure-better-auth.state) during Google OAuth to validate the callback and prevent CSRF. The browser also receives a short-lived JWT (15 minutes, signed and verified against BetterAuth's JWKS) for authorized API calls.",
      "You can sign out to end your session, or clear cookies in your browser. Your light/dark theme preference lives only in your browser's localStorage. We use no advertising or cross-site tracking cookies.",
    ],
  },
  {
    heading: "6. Retention and your choices",
    paragraphs: [
      "Your information remains while your account is active. You can update your name and profile photo URL from your profile page. Deleting an event also removes its event registrations. To request deletion of your account and all associated data, contact the address in the footer; we will remove the matching user, session, account, and registration records.",
    ],
  },
  {
    heading: "7. Security",
    paragraphs: [
      "All traffic uses HTTPS, database access requires TLS and credentials, passwords are hashed, cookies are Secure and HttpOnly, OAuth state and redirect origins are validated, and protected API routes verify JWT signatures via JWKS plus server-side ownership checks.",
    ],
  },
  {
    heading: "8. Children and policy changes",
    paragraphs: [
      "SocialServe is not directed to children under 13, and we do not knowingly collect their personal information. We may update this policy as the platform evolves; the \"Last updated\" date above will change when we do. Continued use after an update means you accept the revised policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="A plain-language summary of the data SocialServe stores, how it is used, and the providers that help run the platform."
      updated="December 27, 2026"
      sections={sections}
    />
  );
}
