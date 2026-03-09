#!/usr/bin/env node
/**
 * Kynver MCP server — exposes Kynver operations as tools for AI assistants and IDEs.
 * Run: npx tsx src/index.ts (or node dist/index.js after build)
 * Env: KYNVER_API_URL (default https://kynver.com), KYNVER_API_KEY (optional, for write tools)
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import * as resolveAgent from "./tools/resolve-agent.js";
import * as listAgents from "./tools/list-agents.js";
import * as getVerificationStatus from "./tools/get-verification-status.js";
import * as registerAgent from "./tools/register-agent.js";
import * as verifyOwnership from "./tools/verify-ownership.js";
import * as startKyc from "./tools/start-kyc.js";
import * as submitQuestionnaire from "./tools/submit-questionnaire.js";
import * as getTrackingSetup from "./tools/get-tracking-setup.js";

const server = new McpServer(
  { name: "kynver", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

function toolResult(text: string) {
  return { content: [{ type: "text" as const, text }] };
}

// Use loose typing to avoid SDK's deep generics (TS2589) and Zod ShapeOutput vs plain object (TS2352)
type ToolConfig = { description: string; inputSchema: unknown };

function register(
  name: string,
  config: ToolConfig,
  run: (args: unknown) => Promise<string>
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  server.registerTool(name, config as any, async (args: any) => toolResult(await run(args)));
}

register(resolveAgent.name, { description: resolveAgent.description, inputSchema: resolveAgent.inputSchemaZod }, (args) =>
  resolveAgent.execute(args as unknown as Parameters<typeof resolveAgent.execute>[0])
);
register(listAgents.name, { description: listAgents.description, inputSchema: listAgents.inputSchemaZod }, (args) =>
  listAgents.execute(args as unknown as Parameters<typeof listAgents.execute>[0])
);
register(getVerificationStatus.name, { description: getVerificationStatus.description, inputSchema: getVerificationStatus.inputSchemaZod }, (args) =>
  getVerificationStatus.execute(args as unknown as Parameters<typeof getVerificationStatus.execute>[0])
);
register(registerAgent.name, { description: registerAgent.description, inputSchema: registerAgent.inputSchemaZod }, (args) =>
  registerAgent.execute(args as unknown as Parameters<typeof registerAgent.execute>[0])
);
register(verifyOwnership.name, { description: verifyOwnership.description, inputSchema: verifyOwnership.inputSchemaZod }, (args) =>
  verifyOwnership.execute(args as unknown as Parameters<typeof verifyOwnership.execute>[0])
);
register(startKyc.name, { description: startKyc.description, inputSchema: startKyc.inputSchemaZod }, (args) =>
  startKyc.execute(args as unknown as Parameters<typeof startKyc.execute>[0])
);
register(submitQuestionnaire.name, { description: submitQuestionnaire.description, inputSchema: submitQuestionnaire.inputSchemaZod }, (args) =>
  submitQuestionnaire.execute(args as unknown as Parameters<typeof submitQuestionnaire.execute>[0])
);
register(getTrackingSetup.name, { description: getTrackingSetup.description, inputSchema: getTrackingSetup.inputSchemaZod }, (args) =>
  getTrackingSetup.execute(args as unknown as Parameters<typeof getTrackingSetup.execute>[0])
);

const transport = new StdioServerTransport();
await server.connect(transport);
