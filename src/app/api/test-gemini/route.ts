import { GoogleGenAI } from "@google/genai";

export async function GET() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return Response.json(
      { ok: false, error: "Missing GEMINI_API_KEY" },
      { status: 500 }
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Return only this text: Driply Gemini test works",
  });

  return Response.json({
    ok: true,
    text: response.text,
  });
}