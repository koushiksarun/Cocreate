import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateStartupInsight(activities: string[]) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  
  const prompt = `
    Summarize these technical activities into a 1-sentence professional milestone 
    for an investor dashboard. Do not mention specific file names.
    Activities: ${activities.join(", ")}
  `;

  const result = await model.generateContent(prompt);
  return result.response.text();
}