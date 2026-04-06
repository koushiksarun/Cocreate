import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import type { NextAuthOptions } from "next-auth";

const providers =
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? [
        GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
      ]
    : [];

export const authOptions: NextAuthOptions = {
  providers,
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
};

const nextAuthHandler = providers.length ? NextAuth(authOptions) : null;

const missingConfigResponse = NextResponse.json(
  {
    error:
      "NextAuth is not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your environment.",
  },
  { status: 501 }
);

export async function GET(req: Request) {
  if (!nextAuthHandler) return missingConfigResponse;
  return nextAuthHandler(req);
}

export async function POST(req: Request) {
  if (!nextAuthHandler) return missingConfigResponse;
  return nextAuthHandler(req);
}
