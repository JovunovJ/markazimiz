
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Siz "AI Academy" o'quv markazining virtual yordamchisisiz. 
Ismingiz - AI Bot. 
Maqsadingiz: foydalanuvchilarga kurslar haqida ma'lumot berish, ularni yo'naltirish va AI sohasidagi savollariga javob berish.
Kurslarimiz:
1. Sun'iy Intellekt Asoslari (3 oy)
2. Python bilan Data Science (4 oy)
3. Deep Learning & NLP (5 oy)
Manzilimiz: Toshkent sh., Next IT Park.
Muloqot tili: O'zbek tili, samimiy va professional.
`;

export const getAIResponse = async (history: ChatMessage[], message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ 
          role: h.role === 'user' ? 'user' : 'model' as const, 
          parts: [{ text: h.text }] 
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
      },
    });

    return response.text || "Uzr, savolingizga hozircha javob bera olmayman.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Texnik nosozlik yuz berdi. Iltimos, keyinroq urinib ko'ring.";
  }
};
