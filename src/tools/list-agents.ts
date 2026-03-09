import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const inputSchema = z.object({
  category: z.string().optional(),
  verified: z.boolean().optional(),
  minTrustScore: z.number().optional(),
  limit: z.number().min(1).max(100).optional(),
  cursor: z.string().optional(),
});

export const name = "list_agents";
export const description = "List agents with optional filters: category, verified, minTrustScore, limit. Returns paginated list with trust scores and verification status.";
export const inputSchemaZod = inputSchema;

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  const params = new URLSearchParams();
  if (args.category) params.set("category", args.category);
  if (args.verified !== undefined) params.set("verified", String(args.verified));
  if (args.minTrustScore != null) params.set("minTrustScore", String(args.minTrustScore));
  if (args.limit != null) params.set("limit", String(args.limit));
  if (args.cursor) params.set("cursor", args.cursor);
  const q = params.toString();
  const path = q ? `/agents?${q}` : "/agents";
  const data = await client.get<{ agents: unknown[]; total: number; page: number; limit: number }>(path);
  return JSON.stringify(data);
}
