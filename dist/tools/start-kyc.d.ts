import { z } from "zod";
declare const inputSchema: z.ZodObject<{
    slug: z.ZodString;
}, "strip", z.ZodTypeAny, {
    slug: string;
}, {
    slug: string;
}>;
export declare const name = "start_kyc";
export declare const description = "Start identity verification (KYC) for an agent. Returns a URL to complete verification. Requires KYNVER_API_KEY.";
export declare const inputSchemaZod: z.ZodObject<{
    slug: z.ZodString;
}, "strip", z.ZodTypeAny, {
    slug: string;
}, {
    slug: string;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
