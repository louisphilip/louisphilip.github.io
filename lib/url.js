/**
 * Validates that an external URL uses an explicit http: or https: scheme.
 * Returns the normalized URL string, or null if missing/invalid/unsafe.
 */
export function safeExternalUrl(value) {
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    if (!trimmed) return null;

    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            return null;
        }
        return parsed.href;
    } catch {
        return null;
    }
}
