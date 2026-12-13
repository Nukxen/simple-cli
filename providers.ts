process.loadEnvFile(new URL('.env', import.meta.url));
const models = [
  {
    name: 'gemini',
    baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    apiKey: process.env.GOOGLEAPI_KEY,
    model: 'gemini-3.8-flash',
  },
  {
    name: 'openrouter',
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_KEY,
    model: 'meta/muse-ember-1.1:free',
  },
];
export default models;
