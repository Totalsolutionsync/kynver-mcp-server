import { z } from "zod";
declare const inputSchema: z.ZodObject<{
    slug: z.ZodString;
}, "strip", z.ZodTypeAny, {
    slug: string;
}, {
    slug: string;
}>;
export declare const name = "get_verification_status";
export declare const description = "Get public verification status for an agent: score, isVerified, currentStatus, steps (kyc, challenge, transactions, questionnaire), nextStep.";
export declare const inputSchemaZod: z.ZodObject<{
    slug: z.ZodString;
}, "strip", z.ZodTypeAny, {
    slug: string;
}, {
    slug: string;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
