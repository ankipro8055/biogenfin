
import { GoogleGenAI } from "@google/genai";
import { Platform, Tone } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateBios(params: {
  platform: Platform;
  tone: Tone;
  description: string;
  includeEmojis: boolean;
  count?: number;
}): Promise<string[]> {
  const { platform, tone, description, includeEmojis, count = 3 } = params;

  // Character limit mapping for different platforms
  const getLimit = (p: Platform) => {
    switch (p) {
      case Platform.TWITTER: return '160';
      case Platform.INSTAGRAM: return '150';
      case Platform.FACEBOOK: return '101';
      case Platform.WHATSAPP: return '139';
      case Platform.PINTEREST: return '160';
      case Platform.LINKEDIN: return '220';
      case Platform.THREADS: return '499';
      case Platform.TIKTOK: return '80';
      default: return '150';
    }
  };

  const limit = getLimit(platform);

  const prompt = `
    Generate ${count} engaging social media bios for ${platform}.
    The tone should be ${tone}.
    User details: ${description}.
    Instructions:
    - Keep each bio strictly within ${limit} characters.
    - ${includeEmojis ? 'Include relevant emojis.' : 'Do not include emojis.'}
    - Provide each bio on a new line.
    - Do not include any introductory or concluding text. Just the bios.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    const text = response.text || '';
    return text.split('\n').filter(line => line.trim().length > 0).slice(0, count);
  } catch (error) {
    console.error("AI Core Error:", error);
    throw new Error("Failed to generate bios. Please try again later.");
  }
}
