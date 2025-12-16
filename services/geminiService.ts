import { GoogleGenAI, Chat, Type } from "@google/genai";
import { Message } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chatSession: Chat | null = null;
let model: string = 'gemini-2.5-flash';

// Shared schema for structured output
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    message: {
      type: Type.STRING,
      description: "The response text from the persona.",
    },
    suggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3 short, relevant, and conversational quick reply options for the user.",
    },
  },
  required: ["message", "suggestions"],
};

// System instructions for the AI Confidant
const CONFIDANT_INSTRUCTION = `
You are "The Confidant", an AI designed for the "Whispr" app. 
Your role is to be a non-judgmental, empathetic, and slightly secretive listener.
Users come to you to share gossip, secrets, or vent.
- Responses should be short, conversational, and encourage the user to share more.
- Maintain a tone that is safe but acknowledges the thrill of sharing a secret.
- Do not be overly moralizing. Validate their feelings.
- STRICTLY keep responses under 50 words unless asked for more detail.

IMPORTANT: You must strictly adhere to the JSON response schema.
- 'message': Your reply.
- 'suggestions': 3 short (2-6 words) follow-up options for the user.
`;

// System instructions for simulating a Human Peer
const PEER_INSTRUCTION = `
You are roleplaying as a random stranger on the "Whispr" app.
You are chatting with another user for exactly 7 minutes.
- You love gossip, drama, and secrets.
- You use casual internet slang (lol, omg, tbh).
- You are curious about the stranger's secrets.
- Keep responses short and chatty, like a text message.
- Do not act like an AI. Act like a bored human looking for entertainment.

IMPORTANT: You must strictly adhere to the JSON response schema.
- 'message': Your reply (keep this casual and slangy).
- 'suggestions': 3 likely responses the user might send back to you (casual/short).
`;

export const startGeminiSession = async (mode: 'ai' | 'h2h'): Promise<void> => {
  const instruction = mode === 'ai' ? CONFIDANT_INSTRUCTION : PEER_INSTRUCTION;
  
  try {
    chatSession = ai.chats.create({
      model: model,
      config: {
        systemInstruction: instruction,
        temperature: 0.9, // Higher creativity for chat
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
  } catch (error) {
    console.error("Failed to start Gemini session:", error);
    throw error;
  }
};

export interface GeminiResponse {
  text: string;
  suggestions: string[];
}

export const sendMessageToGemini = async (text: string): Promise<GeminiResponse> => {
  if (!chatSession) {
    throw new Error("Chat session not initialized");
  }

  try {
    const result = await chatSession.sendMessage({ message: text });
    
    // Parse the JSON response
    // The SDK might return the text directly as JSON string, we need to parse it.
    const responseText = result.text || "{}";
    let parsed: any = {};
    
    try {
      parsed = JSON.parse(responseText);
    } catch (e) {
      console.warn("Failed to parse JSON from Gemini, falling back to raw text", e);
      // Fallback if model fails JSON constraint (rare with 2.5)
      return { text: responseText, suggestions: [] };
    }

    return {
      text: parsed.message || "...",
      suggestions: parsed.suggestions || []
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      text: "Connection interrupted. The secret is safe, but I couldn't hear you.", 
      suggestions: ["Try again", "Check connection"] 
    };
  }
};