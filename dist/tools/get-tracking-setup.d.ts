import { z } from "zod";
declare const inputSchema: z.ZodObject<{
    slug: z.ZodString;
    framework: z.ZodDefault<z.ZodOptional<z.ZodEnum<["langchain", "openai", "anthropic", "manual"]>>>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    framework: "langchain" | "openai" | "anthropic" | "manual";
}, {
    slug: string;
    framework?: "langchain" | "openai" | "anthropic" | "manual" | undefined;
}>;
export declare const name = "get_tracking_setup";
export declare const description = "Get tracking setup for an agent: DID, SDK install snippet, auto-instrumentation code, and next steps. framework: langchain (default), openai, anthropic, or manual. signingKey stubbed until Phase 7. Requires KYNVER_API_KEY.";
export declare const inputSchemaZod: z.ZodObject<{
    slug: z.ZodString;
    framework: z.ZodDefault<z.ZodOptional<z.ZodEnum<["langchain", "openai", "anthropic", "manual"]>>>;
}, "strip", z.ZodTypeAny, {
    slug: string;
    framework: "langchain" | "openai" | "anthropic" | "manual";
}, {
    slug: string;
    framework?: "langchain" | "openai" | "anthropic" | "manual" | undefined;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
