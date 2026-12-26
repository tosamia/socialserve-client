import type { ReactNode } from "react";

// Force dynamic rendering so server-side session checks run on every request.
export const dynamic = "force-dynamic";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return children;
}
