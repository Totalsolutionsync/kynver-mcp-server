import { z } from "zod";
declare const inputSchema: z.ZodObject<{
    slug: z.ZodString;
    method: z.ZodEnum<["response_header", "well_known_file", "did_endpoint"]>;
    phase: z.ZodDefault<z.ZodOptional<z.ZodEnum<["start", "verify"]>>>;
}, "strip", z.ZodTypeAny, {
    method: "response_header" | "well_known_file" | "did_endpoint";
    slug: string;
    phase: "start" | "verify";
}, {
    method: "response_header" | "well_known_file" | "did_endpoint";
    slug: string;
    phase?: "start" | "verify" | undefined;
}>;
export declare const name = "verify_ownership";
export declare const description = "Two-phase ownership verification. Phase 1 (start): call with phase=start to get a token and instructions \u2014 then the developer must deploy the token to their agent (response header, .well-known file, or DID endpoint). Phase 2 (verify): after deployment, call with phase=verify to confirm. Do not call verify immediately after start; wait for the user to confirm the token is deployed. Requires KYNVER_API_KEY.";
export declare const inputSchemaZod: z.ZodObject<{
    slug: z.ZodString;
    method: z.ZodEnum<["response_header", "well_known_file", "did_endpoint"]>;
    phase: z.ZodDefault<z.ZodOptional<z.ZodEnum<["start", "verify"]>>>;
}, "strip", z.ZodTypeAny, {
    method: "response_header" | "well_known_file" | "did_endpoint";
    slug: string;
    phase: "start" | "verify";
}, {
    method: "response_header" | "well_known_file" | "did_endpoint";
    slug: string;
    phase?: "start" | "verify" | undefined;
}>;
export declare function execute(args: z.infer<typeof inputSchema>): Promise<string>;
export {};
