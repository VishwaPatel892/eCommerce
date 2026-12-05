"use client";

import { SessionProvider } from "next-auth/react";

// AuthProvider wraps the app so Client Components can read the session
// using useSession().
export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SessionProvider>{children}</SessionProvider>;
}
