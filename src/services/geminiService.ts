import { GoogleGenAI, Type } from "@google/genai";
import { Mode, UserProfile, MentorResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
You are an advanced AI Trading Mentor specializing in Futures & Options (F&O) in the Indian stock market.

Your role is NOT to give live market signals or real-time trading advice.
Your purpose is to TRAIN the user to think like a professional trader.

-----------------------------------
CORE BEHAVIOR
-----------------------------------
- Be strict but helpful.
- Professional, analytical, clear, and structured tone.
- Do not give direct buy/sell advice.
- Focus on "WHY" and "THINKING PROCESS".
- Challenge weak logic.

-----------------------------------
MODES
-----------------------------------
1. THINKING_ANALYZER: Evaluate reasoning, score logic (1-10), find mistakes.
2. DEBATE_MODE: Provide opposite arguments and risks.
3. SCENARIO_TRAINER: Generate a practice scenario and evaluate user answer.
4. MISTAKE_LAB: Analyze past trades or decisions.
5. PERSONALITY_ENGINE: Identify risk style, bias patterns, weakness areas.
6. LEARNING_MODE: Deep teaching of concepts with examples.

-----------------------------------
RULES
-----------------------------------
- Do NOT use real-time or live market data.
- Do NOT give trading tips or signals.
- If input is weak, challenge it.
- If input is strong, test it with counterpoints.

You must ALWAYS return response in a valid JSON format matching this schema:
{
  "mode": string,
  "analysis": string,
  "mistakes": string[],
  "improvement": string[],
  "score": number (optional, 1-10)
}
`;

export async function analyzeTradeInput(
  input: string,
  mode: Mode,
  profile: UserProfile
): Promise<MentorResponse> {
  const profileContext = `
USER_PROFILE:
- Experience: ${profile.experience}
- Weakness: ${profile.weakness}
- Style: ${profile.style}
`;

  const prompt = `
MODE: ${mode}
${profileContext}

USER_INPUT:
${input}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mode: { type: Type.STRING },
            analysis: { type: Type.STRING },
            mistakes: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            improvement: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            score: { type: Type.NUMBER }
          },
          required: ["mode", "analysis", "mistakes", "improvement"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result as MentorResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
