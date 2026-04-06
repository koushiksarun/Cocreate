import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { startupId, amount } = await req.json();

    const updatedStartup = await prisma.startup.update({
      where: { id: startupId },
      data: {
        votes: { increment: amount || 1 }
      }
    });

    return NextResponse.json(updatedStartup);
  } catch (error: any) {
    console.error("Failed to record vote:", error);
    return NextResponse.json({ error: "Failed to record vote", details: error.message }, { status: 500 });
  }
}
