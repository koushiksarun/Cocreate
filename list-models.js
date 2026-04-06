require('dotenv').config();

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("Available Models:");
    if (data.models) {
      data.models.forEach(m => console.log(`- ${m.name} (${m.supportedGenerationMethods.join(', ')})` ));
    } else {
      console.log("No models found. Check API key.");
      console.log(data);
    }
  } catch (e) {
    console.error("Fetch failed:", e);
  }
}

listModels();
