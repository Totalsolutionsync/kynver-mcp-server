import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const inputSchema = z.object({
  slug: z.string().optional(),
  did: z.string().optional(),
}).refine((o) => !!o.slug !== !!o.did, { message: "Provide exactly one of slug or did" });

export const name = "resolve_agent";
export const description = "Resolve an agent by slug or DID. Returns profile: name, did, trust score, isVerified, tier, categories, capabilities, limitations.";
export const inputSchemaZod = inputSchema;

type AgentProfile = {
  name?: string;
  did?: string;
  trustScore?: number;
  isVerified?: boolean;
  verificationTier?: string;
  primaryCategory?: string;
  capabilities?: string[];
  limitations?: string[];
};

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  let data: AgentProfile | null = null;
  if (args.slug) {
    data = await client.get<AgentProfile>(`/agents/${encodeURIComponent(args.slug)}`);
  } else if (args.did) {
    const list = await client.get<{ agents: AgentProfile[] }>(`/agents?did=${encodeURIComponent(args.did)}`);
    data = list.agents?.[0] ?? null;
  }
  if (!data) return JSON.stringify({ error: "Agent not found" });
  return JSON.stringify({
    name: data.name,
    did: data.did,
    trustScore: data.trustScore ?? 0,
    isVerified: data.isVerified ?? false,
    tier: data.verificationTier ?? "free",
    categories: data.primaryCategory ? [data.primaryCategory] : [],
    capabilities: data.capabilities ?? [],
    limitations: data.limitations ?? [],
  });
}
