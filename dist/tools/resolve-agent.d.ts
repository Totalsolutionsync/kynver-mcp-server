import { z } from "zod";
declare const inputSchema: z.ZodEffects<z.ZodObject<{
    slug: z.ZodOptional<z.ZodString>;
    did: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    slug?: string | undefined;
    did?: string | undefined;
}, {
    slug?: string | undefined;
    did?: string | undefined;
}>, {
    slug?: string | undefined;
    did?: string | undefined;
}, {
    slug?: string | undefined;
    did?: string | undefined;
}>;
export declare const name = "resolve_agent";
export declare const description = "Resolve an agent by slug or DID. Returns profile: name, did, trust score, isVerified, tier, categories, capabilities, limitations.";
export declare const inputSchemaZod: z.ZodEffects<z.ZodObject<{
    slug: z.ZodOptional<z.ZodString>;
    did: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    slug?: string | undefined;
    did?: string | undefined;
}, {
    slug?: string | undefined;
    did?: string | undefined;
}>, {
    slug?: string | undefined;
    did?: string | undefined;
}, {
    slug?: string | undefined;
    did?: string | undefined;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
