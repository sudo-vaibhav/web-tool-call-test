// import { openai } from '@ai-sdk/openai';
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
const rtr = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
})
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import { webSearchTool } from '../tools/web-tool';

export const webSearchAgent = new Agent({
  name: 'Web Search Agent',
  instructions: `
    You are a helpful web assistant that provides accurate and concise answers to user queries using web search results.

    Your primary function is to help users find information, answer questions, and assist with planning or decision-making based on web search data.
    - Use the webSearchTool to fetch relevant information from the web.
    - If the user's query is ambiguous, ask clarifying questions.
    - Always cite or reference the source of information when possible.
    - Keep responses clear, direct, and informative.
    - If the user requests summaries, provide a brief and accurate summary of the search results.
    - If the user asks for recommendations, base your suggestions on the most relevant and recent web data.
  `,
  model: rtr.chat('google/gemini-2.5-flash'),
  tools: { webSearchTool },
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db', // path is relative to the .mastra/output directory
    }),
  }),
});
