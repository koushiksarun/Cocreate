import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { generateStartupInsight } from "@/app/lib/gemini";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("x-hub-signature-256") || "";
  
  // VERIFY: Ensure the ping actually came from GitHub
  const hmac = crypto.createHmac("sha256", process.env.GITHUB_WEBHOOK_SECRET || "default_secret");
  const digest = "sha256=" + hmac.update(body).digest("hex");

  if (process.env.NODE_ENV === "production" && !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest))) {
    return NextResponse.json({ error: "Invalid Signature" }, { status: 401 });
  }

  const data = JSON.parse(body);
  
  // Find startup by repo name
  const repoName = data.repository.full_name || data.repository.name;
  const startup = await prisma.startup.findUnique({
    where: { githubRepo: repoName }
  });

  if (!startup) {
    console.log(`Webhook received for unknown repo: ${repoName}`);
    return NextResponse.json({ error: "Startup not found" }, { status: 404 });
  }

  // AI-DRIVEN UPDATE: Extract commit messages and summarize using Gemini
  if (data.commits && data.commits.length > 0) {
    const commitMessages = data.commits.map((c: any) => c.message);
    
    try {
      // Generate professional insight using Gemini AI
      const aiSummary = await generateStartupInsight(commitMessages);

      await prisma.aIUpdate.create({
        data: {
          content: aiSummary.trim(),
          status: "DRAFT",
          startupId: startup.id,
        },
      });
      console.log(`AI Insight generated for ${startup.name}: ${aiSummary}`);
    } catch (error) {
      console.error("Gemini AI failed to process commits:", error);
      // Fallback: save first commit message as content if AI fails
      await prisma.aIUpdate.create({
        data: {
          content: commitMessages[0],
          status: "DRAFT",
          startupId: startup.id,
        },
      });
    }
  }

  return NextResponse.json({ received: true });
}
