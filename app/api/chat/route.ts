import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { getSystemPrompt } from '@/lib/system-prompt';

// Use Node runtime for reliable Gemini + OpenAI support (Edge can fail with Gemini)
export const runtime = 'nodejs';

// Gemini SDK reads GOOGLE_GENERATIVE_AI_API_KEY; allow GEMINI_API_KEY as alias
if (process.env.GEMINI_API_KEY && !process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  process.env.GOOGLE_GENERATIVE_AI_API_KEY = process.env.GEMINI_API_KEY;
}

const GEMINI_CHAT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

function getChatModel() {
  const geminiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;
  if (geminiKey) {
    return google(GEMINI_CHAT_MODEL);
  }
  return openai.chat('gpt-4o-mini');
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const geminiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!geminiKey && !openaiKey) {
      return new Response(
        JSON.stringify({ error: 'Add OPENAI_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY (Gemini) in environment variables' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const result = await streamText({
      model: getChatModel(),
      system: getSystemPrompt(),
      messages,
      maxTokens: 500,
      temperature: 0.7,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    const message = error instanceof Error ? error.message : 'Failed to process chat request';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
