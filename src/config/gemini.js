



import { GoogleGenerativeAI } from "@google/generative-ai";

// Access your API key (replace 'YOUR_API_KEY' with your actual key or use an environment variable)

const genAI = new GoogleGenerativeAI(API_KEY);

async function run(prompt) {
  // For text-only input, use the gemini-pro model
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const Finalprompt = "Write a short story about a cat who learns to fly.";

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();
  console.log(text);
}

 export default run();