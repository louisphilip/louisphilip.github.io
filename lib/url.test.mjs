import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { safeExternalUrl } from "./url.js";

describe("safeExternalUrl", () => {
    it("allows valid https and http URLs", () => {
        assert.equal(safeExternalUrl("https://github.com/louisphilip"), "https://github.com/louisphilip");
        assert.equal(safeExternalUrl("http://example.com/path?q=1"), "http://example.com/path?q=1");
        assert.equal(safeExternalUrl("  https://medium.com/@louisphilip_s  "), "https://medium.com/@louisphilip_s");
    });

    it("rejects javascript, data, and non-http schemes", () => {
        assert.equal(safeExternalUrl("javascript:alert(1)"), null);
        assert.equal(safeExternalUrl("JAVASCRIPT:alert(1)"), null);
        assert.equal(safeExternalUrl("data:text/html,<script>alert(1)</script>"), null);
        assert.equal(safeExternalUrl("vbscript:msgbox(1)"), null);
        assert.equal(safeExternalUrl("mailto:me@example.com"), null);
    });

    it("rejects empty, relative, malformed, and non-string inputs", () => {
        assert.equal(safeExternalUrl(""), null);
        assert.equal(safeExternalUrl("   "), null);
        assert.equal(safeExternalUrl("example.com"), null);
        assert.equal(safeExternalUrl("/relative/path"), null);
        assert.equal(safeExternalUrl(null), null);
        assert.equal(safeExternalUrl(undefined), null);
        assert.equal(safeExternalUrl(42), null);
    });
});
