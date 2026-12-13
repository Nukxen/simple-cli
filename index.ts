#!/usr/bin/env node
import readline from 'readline/promises';
import askAI from './ai.ts';

//definitions
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//functions
async function awaitResponse<T>(promise: Promise<T>): Promise<T> {
  let frame = 0;
  const frames = ['·..', '.·.', '..·'];
  const timer = setInterval(() => {
    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);
    process.stdout.write(`🤖: Thinking about existence${frames[frame % frames.length]}`);
    frame++;
  }, 300);
  const result = await promise;
  clearInterval(timer);
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
  return result;
}

//main frame
console.clear();
do {
  process.stdout.clearLine(0);
  const ask = await rl.question('> ');
  if (ask === 'exit') break;
  const response = await awaitResponse(askAI(ask));
  console.log(`> ${response}`);
} while (true);
rl.close();
