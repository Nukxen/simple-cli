import OpenAPI from 'openai';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions/index.mjs';
import models from './providers.ts';

const provider = models[1];

const client = new OpenAPI({
  apiKey: provider.apiKey,
  baseURL: provider.baseURL,
});

const context: ChatCompletionMessageParam[] = [];

async function askAI(input: string) {
  try {
    context.push({ role: 'user', content: input });
    const response = await client.chat.completions.create({
      model: provider.model,
      messages: context,
    });
    context.push({ role: 'assistant', content: response.choices[0]?.message.content || '' });
    return response.choices[0]?.message.content;
  } catch (error) {
    console.error('Error while communicating with the AI provider:', error);
  }
}

export default askAI;
