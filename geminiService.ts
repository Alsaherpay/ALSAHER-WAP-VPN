
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiSupportResponse = async (userPrompt: string, history: {role: string, parts: {text: string}[]}[]) => {
  if (!API_KEY) return "AI support is currently unavailable (API key missing).";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: "user", parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: `You are Alsaher VPN Assistant. 
        Your tone is professional, futuristic, and helpful. 
        You help users understand VPN technology, privacy, and troubleshoot connection issues. 
        Alsaher VPN (The Eagle Logo brand) features high-speed servers, AES-256 encryption, and no-logs policy.
        Always mention 'Security with the wings of an Eagle' if relevant.`,
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Alsaher AI node is experiencing high latency. Please try again later.";
  }
};
