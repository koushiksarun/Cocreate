const { PrismaClient } = require('@prisma/client');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const prisma = new PrismaClient();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testAIUpdate() {
  console.log("🚀 Starting Mock AI Update Test...");

  // 1. Find a startup to update
  const startup = await prisma.startup.findFirst({
    where: { name: "MedFlow Analytics" }
  });

  if (!startup) {
    console.error("❌ Startup 'MedFlow Analytics' not found in DB. Run seed first.");
    return;
  }

  // 2. Mock commit messages
  const mockCommits = [
    "feat: implement HIPAA compliant data encryption at rest",
    "fix: optimize SQL queries for patient dashboard performance",
    "chore: update dependencies and security patches"
  ];

  console.log("📝 Mock Commits:", mockCommits);

  try {
    // 3. Call Gemini AI (Simulating src/app/lib/gemini.ts)
    console.log("🤖 Calling Gemini AI...");
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const prompt = `
      Summarize these technical activities into a 1-sentence professional milestone 
      for an investor dashboard. Do not mention specific file names.
      Activities: ${mockCommits.join(", ")}
    `;

    const result = await model.generateContent(prompt);
    const aiSummary = result.response.text().trim();
    console.log("✨ Gemini Generated Insight:", aiSummary);

    // 4. Save to DB as DRAFT (Simulating webhook route)
    const update = await prisma.aIUpdate.create({
      data: {
        content: aiSummary,
        status: "DRAFT",
        startupId: startup.id,
      },
    });

    console.log("✅ Successfully saved AI Insight to Database!");
    console.log("📌 Update ID:", update.id);
    console.log("📊 You can now see this in your 'Review AI Updates' tab.");

  } catch (error) {
    console.error("❌ AI Update failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

testAIUpdate();
