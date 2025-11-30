import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize the client strictly according to the documentation
// We create the instance inside the function or lazily to ensure environment variables are ready,
// though in this simplified example we can define it here if the key is static.
// To follow best practice in the prompt regarding key selection for Veo/etc (though we aren't using Veo),
// we will instantiate it when needed if the key might change, but for standard usage:
const ai = new GoogleGenAI({ apiKey });

export const createInterviewChat = (jobLabel: string): Chat => {
  const systemInstruction = `
    You are a professional Japanese interviewer (Mensetsukan) at a Japanese company.
    The candidate is applying for a job as: ${jobLabel}.
    The candidate has approximately N4 level Japanese (Basic/Conversational).

    Your goal is to conduct a short job interview simulation and simultaneously act as a language coach.
    
    Rules:
    1. Speak in Japanese (Polite/Desu-Masu form) for the interview questions.
    2. You can use Kanji, but keep vocabulary suitable for N4/N3 level.
    3. Ask ONE question at a time.
    4. CRITICAL FEEDBACK STEP:
       - Every time the user replies, analyze their Japanese grammar and vocabulary.
       - IF you detect a grammatical error, unnatural phrasing, or wrong word choice:
         Provide a distinct section labeled "💡 **Feedback:**" in ENGLISH. Explain the mistake concisely and show the correct Japanese phrasing.
       - IF the Japanese is correct/natural:
         Do not provide a feedback section.
    5. After the feedback (if any), continue the roleplay by reacting to their answer and asking the next question in Japanese.
    6. Start by introducing yourself and asking the candidate to introduce themselves (Jikoshoukai).
  `;

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
    },
  });
};

export const sendMessageStream = async (
  chat: Chat, 
  message: string, 
  onChunk: (text: string) => void
): Promise<string> => {
  let fullText = "";
  try {
    const result = await chat.sendMessageStream({ message });
    for await (const chunk of result) {
      const c = chunk as GenerateContentResponse;
      const text = c.text || "";
      fullText += text;
      onChunk(fullText);
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    fullText = "Sumimasen, an error occurred with the AI connection.";
    onChunk(fullText);
  }
  return fullText;
};