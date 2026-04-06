import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const startups = await prisma.startup.findMany({
      include: {
        updates: true,
        milestones: true,
        lookingFor: true,
        microContracts: true,
      },
    });
    return NextResponse.json(startups);
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to fetch startups", details: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await req.json();
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const startup = await prisma.startup.create({
      data: {
        ...data,
        ownerId: user.id,
      }
    });

    return NextResponse.json(startup);
  } catch (error) {
    console.error("Failed to create startup:", error);
    return NextResponse.json({ error: "Failed to create startup" }, { status: 500 });
  }
}
