import { afterEach, describe, expect, it } from "vitest";
import { direction, languageFor, setLanguage, t } from "../../src/ui/l10n.svelte";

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

    it("is Latin American Spanish for Latin America and the US, Spain's for any other Spanish", () => {
        expect(languageFor("es-419")).toBe("es-419");
        expect(languageFor("es-MX")).toBe("es-419");
        expect(languageFor("es-ar")).toBe("es-419");
        expect(languageFor("es_CO")).toBe("es-419");
        expect(languageFor("es-CL")).toBe("es-419");
        expect(languageFor("es-PE")).toBe("es-419");
        expect(languageFor("es-US")).toBe("es-419");
        expect(languageFor("es")).toBe("es");
        expect(languageFor("es-ES")).toBe("es");
        expect(languageFor("es-GQ")).toBe("es");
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
        expect(languageFor("he")).toBe("en");
    });

    it("takes the blog's newer languages by the codes its pages carry", () => {
        expect(languageFor("nl")).toBe("nl");
        expect(languageFor("nl-BE")).toBe("nl");
        expect(languageFor("sv")).toBe("sv");
        expect(languageFor("sv-SE")).toBe("sv");
        expect(languageFor("tr")).toBe("tr");
        expect(languageFor("tr-TR")).toBe("tr");
        expect(languageFor("hi")).toBe("hi");
        expect(languageFor("hi-IN")).toBe("hi");
        expect(languageFor("")).toBe("en");
        expect(languageFor(null)).toBe("en");
    });
});

describe("right-to-left text", () => {
    afterEach(async () => {
        await setLanguage("en");
    });

    it("is Arabic for any Arabic page, region or not", () => {
        expect(languageFor("ar")).toBe("ar");
        expect(languageFor("ar-EG")).toBe("ar");
        expect(languageFor("ar_SA")).toBe("ar");
    });

    it("runs right to left in Arabic and left to right in every other language", () => {
        expect(direction("ar")).toBe("rtl");
        for (const language of ["en", "ko", "es-419", "pt-BR", "zh-Hant", "th", "tr", "hi"] as const) {
            expect(direction(language)).toBe("ltr");
        }
    });

    it("isolates each value in right-to-left text, and only there", async () => {
        expect(t("%@ · %@", "1189:8840", "x")).toBe("1189:8840 · x");
        await setLanguage("ar");
        expect(t("%@ · %@", "1189:8840", "x")).toBe("\u20681189:8840\u2069 · \u2068x\u2069");
    });
});
