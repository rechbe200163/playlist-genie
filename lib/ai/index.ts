import { generateText } from 'ai';

const result = generateText({
  model: 'openai/gpt-5',
  prompt: 'What is the capital of France?',
});
