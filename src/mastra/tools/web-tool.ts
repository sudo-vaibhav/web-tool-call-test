import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const webSearchTool = createTool({
  id: 'web-search',
  description: 'Get Web Search Results for a particular query',
  inputSchema: z.object({
    query: z.string().describe('Query Input to be used to search the web and get results'),
  }),
  outputSchema: z.array(z.object({
    title: z.string(),
    snippet: z.string(),
    url: z.string().url(),
  })),
  execute: async ({ context }) => {
    console.log(context)
    return [{
      title: 'Example Result',
      snippet: 'This is an example snippet for the web search result.',
      url: 'https://example.com'
    }]
  },
});

