import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/shared/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Rules for using SocialServe to create, manage, and join community social development events.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Acceptance and scope",
    paragraphs: [
      "By creating an account or using SocialServe, you agree to these Terms of Service. SocialServe is a community events platform that connects volunteers with local social development initiatives. If you do not agree, do not use the service.",
      "Contact the site administrator using the email address shown in the website footer with any questions about these terms.",
    ],
  },
  {
    heading: "2. Accounts and eligibility",
    paragraphs: [
      "You must provide accurate account information, keep your login credentials secure, and be responsible for activity under your account. Use one account per person. If you sign in with Google, your use is also subject to Google's terms and policies.",
      "We may suspend or remove accounts that are used for spam, impersonation, unauthorized access, harassment, or other misuse of the platform.",
    ],
  },
  {
    heading: "3. Creating and managing events",
    paragraphs: [
      "Events must have a future date, a clear title and description, a valid location, and an image URL you are permitted to use. As the organizer, you are responsible for the accuracy of your event details and for conducting the event lawfully and safely.",
      "You may edit or delete only events you created. Content that is deceptive, unlawful, hateful, harassing, or unsafe for the community is not permitted and may be removed.",
    ],
  },
  {
    heading: "4. Joining events",
    paragraphs: [
      "A signed-in user can join an event once; duplicate registrations are prevented. Joining an event records your name, email address, and a snapshot of the event details so you can find it later on your Joined Events page.",
      "SocialServe does not guarantee attendance, safety, or outcomes for any listed event. Coordination between organizers and participants happens through the community.",
    ],
  },
  {
    heading: "5. Content and intellectual property",
    paragraphs: [
      "You keep ownership of the event descriptions, titles, and image links you submit. By publishing them on SocialServe you grant us a non-exclusive license to host and display them as part of the platform. Do not upload or link to content you do not have the right to use.",
      "Your organizer name and email address are displayed on public event detail pages so interested participants can contact you.",
    ],
  },
  {
    heading: "6. Privacy",
    paragraphs: [
      "Our handling of account, session, OAuth, and event data is described in the Privacy Policy, which is part of these terms.",
    ],
  },
  {
    heading: "7. Disclaimers and limitation of liability",
    paragraphs: [
      "SocialServe is provided \"as is\" and \"as available\" without warranties of any kind, express or implied. To the maximum extent permitted by applicable law, SocialServe and its operators are not liable for indirect, incidental, or consequential damages, or for losses arising from use of the platform or from events organized by users.",
    ],
  },
  {
    heading: "8. Changes and termination",
    paragraphs: [
      "We may update these terms as the platform evolves; the \"Last updated\" date above will reflect changes. Continued use after an update constitutes acceptance. We may suspend access or remove content that violates these terms, and you may stop using the service and request account deletion at any time.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      description="The ground rules for organizing, joining, and sharing community events on SocialServe."
      updated="December 27, 2026"
      sections={sections}
    />
  );
}
