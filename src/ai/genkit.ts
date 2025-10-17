
import {genkit, type Genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

let aiInstance: Genkit;

if (process.env.NODE_ENV === 'production') {
  // In production, we only need the client-side Genkit.
  aiInstance = genkit({
    plugins: [googleAI()],
    model: 'googleai/gemini-2.5-flash',
  });
} else {
  // In development, we might have a different configuration
  // For now, we'll use the same as production.
  aiInstance = genkit({
    plugins: [
      googleAI({
        apiKey: process.env.GEMINI_API_KEY,
      }),
    ],
    model: 'googleai/gemini-2.5-flash',
  });
}

export const ai = aiInstance;
