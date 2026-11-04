import { describe, expect, it } from "vitest";
import { pageLanguage, type PageElement } from "../../src/app/page";

/** An element with these attributes. */
function element(attributes: Record<string, string>): PageElement {
    return { getAttribute: (name) => attributes[name] ?? null };
}

describe("the page's language", () => {
    it("is the first lang among the element and its ancestors", () => {
        expect(pageLanguage(element({}), element({ lang: "zh-hans" }), element({ lang: "en" }))).toBe("zh-hans");
        expect(pageLanguage(element({ lang: " ko " }), element({ lang: "en" }))).toBe("ko");
        expect(pageLanguage(element({ lang: "" }), null, element({}))).toBeNull();
    });
});
