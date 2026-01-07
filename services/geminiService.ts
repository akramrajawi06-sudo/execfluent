import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY || ''; 
  if (!apiKey) {
    console.warn("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateLessonPlan = async (topic: string, studentLevel: string, region: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Act as an executive business English coach. Create a brief, high-level lesson plan for a student.
      
      Topic: ${topic}
      Student Level: ${studentLevel}
      Region: ${region} (Customize cultural references for this region)
      
      Structure:
      1. Warm-up (5 min)
      2. Key Vocabulary (Business centric)
      3. Roleplay Scenario
      4. Feedback Focus
      
      Keep it concise and formatted in Markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Could not generate lesson plan. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service. Please ensure API Key is valid.";
  }
};