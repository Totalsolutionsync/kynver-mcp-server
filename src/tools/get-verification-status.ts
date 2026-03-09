import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const inputSchema = z.object({ slug: z.string() });

export const name = "get_verification_status";
export const description = "Get public verification status for an agent: score, isVerified, currentStatus, steps (kyc, challenge, transactions, questionnaire), nextStep.";
export const inputSchemaZod = inputSchema;

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  const data = await client.get<{ isVerified: boolean; currentStatus: string; steps: Record<string, boolean>; score: number; nextStep: string | null }>(
    `/agents/${encodeURIComponent(args.slug)}/verification/public-summary`
  ).catch((e) => {
    if (e?.message?.includes("404") || e?.message?.includes("not found")) return null;
    throw e;
  });
  if (!data) return JSON.stringify({ error: "Agent not found" });
  return JSON.stringify(data);
}
