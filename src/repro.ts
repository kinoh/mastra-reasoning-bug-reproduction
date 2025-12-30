import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';

type ContentPart =
  | { type: 'text'; text: string }
  | { type: 'image'; image: string; mimeType?: string };

const model = 'openai/gpt-5-mini';

const agent = new Agent({
  id: 'repro-agent',
  name: 'Reasoning Repro Agent',
  instructions: 'Answer the user. Keep it brief.',
  model,
  memory: new Memory({
    storage: new LibSQLStore({
      id: 'repro-memory-store',
      url: 'file:./mastra.db',
    }),
  }),
});

const userId = 'repro-user';
const threadId = 'repro-thread';

const buildMessage = (text: string) => {
  const contentParts: ContentPart[] = [];
  contentParts.push({ type: 'text', text });
  return [{ role: 'user', content: contentParts }] as const;
};

const run = async () => {
  const firstInput = 'Think step by step and answer: 2 + 2.';
  const secondInput = 'Hello.';

  const firstResponse = await agent.generate(buildMessage(firstInput), {
    memory: {
      resource: userId,
      thread: threadId,
      options: { lastMessages: 20 },
    },
  });

  console.log('first response');
  console.dir(firstResponse, { depth: null });

  try {
    const secondResponse = await agent.generate(buildMessage(secondInput), {
      memory: {
        resource: userId,
        thread: threadId,
        options: { lastMessages: 20 },
      },
    });
    console.log('second response');
    console.dir(secondResponse, { depth: null });
  } catch (err) {
    if (err instanceof Error) {
      console.error('second error', err.message);
      console.error(err);
    } else {
      console.error('second error', err);
    }
    process.exitCode = 1;
  }
};

void run();
