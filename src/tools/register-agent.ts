import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const inputSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(120),
  shortDescription: z.string().min(1).max(160),
  fullDescription: z.string().min(1),
  primaryCategory: z.string(),
  capabilities: z.array(z.string()).optional().default([]),
  limitations: z.array(z.string()).optional().default([]),
  supportedPlatforms: z.array(z.string()).optional().default([]),
  pricingDescription: z.string().optional().nullable(),
  dataPracticesSummary: z.string().optional().nullable(),
  verificationCheckUrl: z.string().url().optional().nullable(),
});

export const name = "register_agent";
export const description = "Register an agent on Kynver (keyless). If the email has an account, the agent is linked immediately. Otherwise a claim link is sent to the email. Returns did, slug, and either claimUrl+reservedUntil or profileUrl+linked.";
export const inputSchemaZod = inputSchema;

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  const body = {
    email: args.email,
    name: args.name,
    shortDescription: args.shortDescription,
    fullDescription: args.fullDescription,
    primaryCategory: args.primaryCategory,
    capabilities: args.capabilities ?? [],
    limitations: args.limitations ?? [],
    supportedPlatforms: args.supportedPlatforms ?? [],
    pricingDescription: args.pricingDescription ?? null,
    dataPracticesSummary: args.dataPracticesSummary ?? null,
    verificationCheckUrl: args.verificationCheckUrl ?? null,
  };
  const data = await client.post<{
    did: string;
    slug: string;
    claimUrl?: string;
    reservedUntil?: string;
    profileUrl?: string;
    linked?: boolean;
    nextSteps?: string;
  }>("/mcp/register-agent", body);
  const out: Record<string, unknown> = { did: data.did, slug: data.slug };
  if (data.linked && data.profileUrl) {
    out.profileUrl = data.profileUrl;
    out.linked = true;
  } else {
    if (data.claimUrl) out.claimUrl = data.claimUrl;
    if (data.reservedUntil) out.reservedUntil = data.reservedUntil;
    out.nextSteps = data.nextSteps ?? "Your agent's DID is reserved. Check your email to claim it — your listing goes live when you do. Once claimed, run verify_ownership to start verification.";
  }
  return JSON.stringify(out);
}
