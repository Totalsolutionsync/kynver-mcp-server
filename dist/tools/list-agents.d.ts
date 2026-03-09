import { z } from "zod";
declare const inputSchema: z.ZodObject<{
    category: z.ZodOptional<z.ZodString>;
    verified: z.ZodOptional<z.ZodBoolean>;
    minTrustScore: z.ZodOptional<z.ZodNumber>;
    limit: z.ZodOptional<z.ZodNumber>;
    cursor: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    category?: string | undefined;
    verified?: boolean | undefined;
    minTrustScore?: number | undefined;
    limit?: number | undefined;
    cursor?: string | undefined;
}, {
    category?: string | undefined;
    verified?: boolean | undefined;
    minTrustScore?: number | undefined;
    limit?: number | undefined;
    cursor?: string | undefined;
}>;
export declare const name = "list_agents";
export declare const description = "List agents with optional filters: category, verified, minTrustScore, limit. Returns paginated list with trust scores and verification status.";
export declare const inputSchemaZod: z.ZodObject<{
    category: z.ZodOptional<z.ZodString>;
    verified: z.ZodOptional<z.ZodBoolean>;
    minTrustScore: z.ZodOptional<z.ZodNumber>;
    limit: z.ZodOptional<z.ZodNumber>;
    cursor: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    category?: string | undefined;
    verified?: boolean | undefined;
    minTrustScore?: number | undefined;
    limit?: number | undefined;
    cursor?: string | undefined;
}, {
    category?: string | undefined;
    verified?: boolean | undefined;
    minTrustScore?: number | undefined;
    limit?: number | undefined;
    cursor?: string | undefined;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
