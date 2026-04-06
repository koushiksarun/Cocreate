"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

const authEnabled = Boolean(
  process.env.GOOGLE_CLIENT_ID &&
  process.env.GOOGLE_CLIENT_SECRET &&
  process.env.NEXTAUTH_SECRET
);

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="flex justify-between items-center p-6 border-b">
      <Link href="/" className="text-xl font-black">VENTUREFLOW</Link>
      <div className="flex gap-6 items-center">
        <Link href="/trust">Trust</Link>
        {authEnabled ? (
          session ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <button onClick={() => signOut()} className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-bold">Sign Out</button>
            </>
          ) : (
            <button onClick={() => signIn("google")} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Sign In</button>
          )
        ) : (
          <span className="text-slate-500 text-sm">Auth disabled</span>
        )}
      </div>
    </nav>
  );
}
