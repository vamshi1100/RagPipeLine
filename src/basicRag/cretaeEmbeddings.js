
import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function createEmbeddings(chunks) {
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: chunks,
        config: {
            taskType: "RETRIEVAL_DOCUMENT",
            outputDimensionality: 1536,
        },
    });
    const embeddings = response.embeddings.map((item) => item.values);
    return embeddings;
}
