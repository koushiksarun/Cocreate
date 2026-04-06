import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { contractId } = await req.json();
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const updatedContract = await prisma.microContract.update({
      where: { id: contractId },
      data: {
        claimerId: user.id
      }
    });

    return NextResponse.json(updatedContract);
  } catch (error) {
    console.error("Failed to claim contract:", error);
    return NextResponse.json({ error: "Failed to claim contract" }, { status: 500 });
  }
}
