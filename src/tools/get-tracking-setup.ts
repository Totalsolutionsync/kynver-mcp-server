import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const FRAMEWORKS = ["langchain", "openai", "anthropic", "manual"] as const;
const inputSchema = z.object({
  slug: z.string(),
  framework: z.enum(FRAMEWORKS).optional().default("langchain"),
});

export const name = "get_tracking_setup";
export const description = "Get tracking setup for an agent: DID, SDK install snippet, auto-instrumentation code, and next steps. framework: langchain (default), openai, anthropic, or manual. signingKey stubbed until Phase 7. Requires KYNVER_API_KEY.";
export const inputSchemaZod = inputSchema;

const TEMPLATES: Record<string, { sdkInstall: string; autoInstrument: string }> = {
  langchain: {
    sdkInstall: `npm install @kynver/sdk @langchain/core

# Set these environment variables:
KYNVER_AGENT_DID={did}
KYNVER_API_KEY=<your-api-key>   # Dashboard → Settings → API Keys`,
    autoInstrument: `// Add as the FIRST import in your agent entry file — nothing else changes
import '@kynver/sdk/auto';
// @kynver/sdk/auto patches Runnable.invoke (LangChain chains) and
// CompiledStateGraph.invoke (LangGraph) automatically.
// Every chain.invoke() and graph.invoke() is tracked.`,
  },
  openai: {
    sdkInstall: `npm install @kynver/sdk openai

# Set these environment variables:
KYNVER_AGENT_DID={did}
KYNVER_API_KEY=<your-api-key>`,
    autoInstrument: `// Add as the FIRST import in your agent entry file
import '@kynver/sdk/auto';
// @kynver/sdk/auto patches OpenAI's chat.completions.create automatically.
// All calls to client.chat.completions.create() are tracked.`,
  },
  anthropic: {
    sdkInstall: `npm install @kynver/sdk @anthropic-ai/sdk

# Set these environment variables:
KYNVER_AGENT_DID={did}
KYNVER_API_KEY=<your-api-key>`,
    autoInstrument: `// Add as the FIRST import in your agent entry file
import '@kynver/sdk/auto';
// @kynver/sdk/auto patches Anthropic's messages.create automatically.
// All calls to client.messages.create() are tracked.`,
  },
  manual: {
    sdkInstall: `npm install @kynver/sdk`,
    autoInstrument: `import { KynverTracker } from '@kynver/sdk';

const tracker = new KynverTracker({
  agentDid: '{did}',
  apiKey: process.env.KYNVER_API_KEY,
});

// Call after each execution:
const result = await yourAgent.run(input);
await tracker.reportExecution({
  instruction: input,       // the user's request
  output: result,           // your agent's response
  taskCategory: 'general',  // categorize the task type
  status: 'success',        // 'success' | 'error' | 'partial'
  durationMs: elapsed,      // optional: how long the execution took
});`,
  },
};

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  if (!client.hasApiKey()) return JSON.stringify({ error: client.noApiKeyMessage() });

  const agent = await client.get<{ did: string }>(`/agents/${encodeURIComponent(args.slug)}`);
  if (!agent?.did) return JSON.stringify({ error: "Agent not found" });

  const did = agent.did;
  const t = TEMPLATES[args.framework] ?? TEMPLATES.langchain;
  const sdkInstallCode = t.sdkInstall.replace(/\{did\}/g, did);
  const autoInstrumentCode = t.autoInstrument.replace(/\{did\}/g, did);

  const nextSteps = `Your agent DID (${did}) is live. To add the Verified badge and enable Tier 2 self-sovereign signing, run verify_ownership next. Once verified, re-run get_tracking_setup to receive your signingKey.`;

  return JSON.stringify({
    did,
    signingKey: null,
    sdkInstallCode,
    autoInstrumentCode,
    nextSteps,
  });
}
