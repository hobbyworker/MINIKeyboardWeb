import { describe, expect, it } from "vitest";
import { languageFor } from "../../src/ui/l10n.svelte";

describe("the app's language for a page's or browser's code", () => {
    it("is Brazilian Portuguese only for Brazil, Portugal's for any other Portuguese", () => {
        expect(languageFor("pt-br")).toBe("pt-BR");
        expect(languageFor("pt-BR")).toBe("pt-BR");
        expect(languageFor("pt_BR")).toBe("pt-BR");
        expect(languageFor("pt")).toBe("pt-PT");
        expect(languageFor("pt-PT")).toBe("pt-PT");
        expect(languageFor("pt-pt")).toBe("pt-PT");
        expect(languageFor("pt-AO")).toBe("pt-PT");
    });

    it("tells the Chinese scripts apart by script or region", () => {
        expect(languageFor("zh-hans")).toBe("zh-Hans");
        expect(languageFor("zh-CN")).toBe("zh-Hans");
        expect(languageFor("zh-hant")).toBe("zh-Hant");
        expect(languageFor("zh-TW")).toBe("zh-Hant");
        expect(languageFor("zh-HK")).toBe("zh-Hant");
    });

    it("takes any other by its language, and English when there is none", () => {
        expect(languageFor("ko-KR")).toBe("ko");
        expect(languageFor(" de ")).toBe("de");
        expect(languageFor("ru-RU")).toBe("ru");
        expect(languageFor("th")).toBe("th");
        expect(languageFor("ar")).toBe("en");
        expect(languageFor("")).toBe("en");
        expect(languageFor(null)).toBe("en");
    });
});
