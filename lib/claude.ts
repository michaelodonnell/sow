import { SYSTEM_PROMPT } from '../constants/systemPrompt';
import { ChatMessage } from '../types';

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';

// NOTE: In production, route these calls through a backend to avoid
// exposing the API key in the app binary.
function getApiKey(): string {
  return process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY ?? '';
}

export async function sendChatMessage(
  messages: Omit<ChatMessage, 'id' | 'createdAt'>[]
): Promise<string> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('EXPO_PUBLIC_ANTHROPIC_API_KEY is not set. Add it to your .env file.');
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'prompt-caching-2024-07-31',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system: [
        {
          type: 'text',
          text: SYSTEM_PROMPT,
          // Prompt caching: system prompt is large and static — cache it
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: messages.map(m => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Claude API error ${response.status}: ${error}`);
  }

  const data = await response.json() as {
    content: Array<{ type: string; text: string }>;
  };

  const textBlock = data.content.find(b => b.type === 'text');
  if (!textBlock) throw new Error('No text in Claude response');
  return textBlock.text;
}
