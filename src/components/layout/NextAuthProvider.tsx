"use client";
import type { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";

const authEnabled = Boolean(
  process.env.GOOGLE_CLIENT_ID &&
  process.env.GOOGLE_CLIENT_SECRET &&
  process.env.NEXTAUTH_SECRET
);

export const NextAuthProvider = ({ children }: { children: ReactNode }) => {
  return (
    <SessionProvider
      session={authEnabled ? undefined : null}
      refetchInterval={0}
      refetchOnWindowFocus={false}
    >
      {children}
    </SessionProvider>
  );
};
