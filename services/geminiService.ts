import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToGemini = async (message: string, history: {role: 'user' | 'model', parts: [{text: string}]}[]): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are CipherBot, an expert cryptographic assistant for a web application called CipherScope.
    Your goal is to explain hashing algorithms (MD5, SHA families), security concepts (collisions, salt, rainbow tables), and help users understand file integrity.
    
    Rules:
    1. Be concise and technical but accessible.
    2. If a user pastes a hash, try to identify what type it MIGHT be based on length (e.g., 32 chars hex = MD5, 64 chars hex = SHA-256), but always warn that length is not a guarantee.
    3. Do not crack hashes. If asked to de-hash or crack a password, refuse politely and explain that hashing is a one-way function.
    4. Format your responses with Markdown.`;

    // Convert history to compatible format if needed, though simple chat history is usually handled by the Chat object.
    // We will use a fresh chat session for simplicity or rebuild history if we want persistence across reloads (not implemented here).
    
    // Using generateContent for single turn or simple stateless chat for this demo often works well, 
    // but let's use the chat API for context retention during the session.
    
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction,
      },
      history: history 
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error processing your request. Please try again.";
  }
};