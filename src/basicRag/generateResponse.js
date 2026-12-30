import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateResponse(query, context) {
    const response = await ai.models.generateContent({
        // model: "gemini-3.8-flash",
        model: "gemini-3.5-flash-lite",

        contents: `
            Answer the question using the context provided below.
            Context:${context}
            Question:${query}
            Instructions:
            - Answer based only on the provided context.
            - If the answer is not available in the context,
              say "I don't have enough information to answer."
            - Give a clear and concise answer.
        `
    });

    return response.text;
}