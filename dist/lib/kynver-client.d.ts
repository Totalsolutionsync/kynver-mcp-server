/**
 * Thin fetch wrapper for Kynver API. Base URL from KYNVER_API_URL; optional Bearer from KYNVER_API_KEY.
 */
export declare function get<T = unknown>(path: string): Promise<T>;
export declare function post<T = unknown>(path: string, body: unknown): Promise<T>;
export declare function hasApiKey(): boolean;
export declare function noApiKeyMessage(): string;
