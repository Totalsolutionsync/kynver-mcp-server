import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const METHODS = ["response_header", "well_known_file", "did_endpoint"] as const;
const inputSchema = z.object({
  slug: z.string(),
  method: z.enum(METHODS),
  phase: z.enum(["start", "verify"]).optional().default("start"),
});

export const name = "verify_ownership";
export const description = "Two-phase ownership verification. Phase 1 (start): call with phase=start to get a token and instructions — then the developer must deploy the token to their agent (response header, .well-known file, or DID endpoint). Phase 2 (verify): after deployment, call with phase=verify to confirm. Do not call verify immediately after start; wait for the user to confirm the token is deployed. Requires KYNVER_API_KEY.";
export const inputSchemaZod = inputSchema;

function instructionsFor(method: string, token: string): string {
  switch (method) {
    case "response_header":
      return `Add header X-Kynver-Challenge: ${token} to your agent's HTTP response.`;
    case "well_known_file":
      return `Serve the token as plain text at your agent's origin at path /.well-known/kynver-challenge. Content: ${token}`;
    case "did_endpoint":
      return `Return { "kynver_challenge": "${token}" } from your DID document endpoint.`;
    default:
      return `Deploy token: ${token}`;
  }
}

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  if (!client.hasApiKey()) return JSON.stringify({ error: client.noApiKeyMessage() });

  const slug = encodeURIComponent(args.slug);
  const pathBase = `/agents/${slug}/verification`;

  if (args.phase === "start") {
    const data = await client.post<{ token: string; expiresAt?: string }>(`${pathBase}/challenge/start`, {});
    const instructions = instructionsFor(args.method, data.token);
    return JSON.stringify({
      token: data.token,
      method: args.method,
      instructions,
      expiresAt: data.expiresAt,
    });
  }

  const data = await client.post<{ ok?: boolean; error?: string }>(`${pathBase}/verify`, { method: args.method }).catch((e: Error) => ({
    ok: false,
    error: e.message,
  }));
  if (data?.ok) {
    return JSON.stringify({ challengePassed: true, nextStep: "Complete KYC and questionnaire in the dashboard to apply for the Verified badge." });
  }
  return JSON.stringify({
    challengePassed: false,
    error: (data as { error?: string })?.error ?? "Verification failed",
    hint: "Ensure the token is deployed and reachable, then try again.",
  });
}
