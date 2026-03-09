import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const inputSchema = z.object({ slug: z.string() });

export const name = "start_kyc";
export const description = "Start identity verification (KYC) for an agent. Returns a URL to complete verification. Requires KYNVER_API_KEY.";
export const inputSchemaZod = inputSchema;

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  if (!client.hasApiKey()) return JSON.stringify({ error: client.noApiKeyMessage() });

  const data = await client.post<{ url?: string; kycUrl?: string }>(
    `/agents/${encodeURIComponent(args.slug)}/verification/kyc`,
    {}
  );
  const kycUrl = data.url ?? data.kycUrl ?? "";
  return JSON.stringify({
    kycUrl,
    message: "Visit this URL to complete identity verification (about 2 min). Kynver is notified automatically when complete.",
  });
}
