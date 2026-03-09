import { z } from "zod";
declare const inputSchema: z.ZodObject<{
    slug: z.ZodString;
    answers: z.ZodRecord<z.ZodString, z.ZodString>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    answers: Record<string, string>;
}, {
    slug: string;
    answers: Record<string, string>;
}>;
export declare const name = "submit_questionnaire";
export declare const description = "Submit the verification questionnaire for an agent. answers: object with keys like 1.1, 1.2, 2.1, 3.1, 4.1, 5.1. Requires KYNVER_API_KEY.";
export declare const inputSchemaZod: z.ZodObject<{
    slug: z.ZodString;
    answers: z.ZodRecord<z.ZodString, z.ZodString>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    answers: Record<string, string>;
}, {
    slug: string;
    answers: Record<string, string>;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
