import { z } from "zod";
import * as client from "../lib/kynver-client.js";

const inputSchema = z.object({
  slug: z.string(),
  answers: z.record(z.string(), z.string()),
});

export const name = "submit_questionnaire";
export const description = "Submit the verification questionnaire for an agent. answers: object with keys like 1.1, 1.2, 2.1, 3.1, 4.1, 5.1. Requires KYNVER_API_KEY.";
export const inputSchemaZod = inputSchema;

export async function execute(args: z.infer<typeof inputSchema>): Promise<string> {
  if (!client.hasApiKey()) return JSON.stringify({ error: client.noApiKeyMessage() });

  const data = await client.post<{ status?: string }>(
    `/agents/${encodeURIComponent(args.slug)}/verification/questionnaire`,
    { answers: args.answers }
  );
  return JSON.stringify({
    status: data.status ?? "under_review",
    message: "Your application is under review. Kynver will notify you within 5 business days.",
  });
}
