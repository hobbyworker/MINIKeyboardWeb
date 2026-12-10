// The interface's words. English is the message itself; each other language is a table of its own, loaded when it is
// chosen (a chunk beside the module). The page that holds the app says which language — the app has no choice of its own.

export const LANGUAGES = [
    "en",
    "ko",
    "ja",
    "zh-Hans",
    "zh-Hant",
    "es",
    "es-419",
    "pt-BR",
    "pt-PT",
    "fr",
    "de",
    "it",
    "nl",
    "pl",
    "ru",
    "sv",
    "tr",
    "id",
    "vi",
    "th",
    "hi",
    "ar",
] as const;
export type Language = (typeof LANGUAGES)[number];

/** The languages written right to left — the app shows Arabic; Hebrew, Persian and Urdu would join it. */
const RIGHT_TO_LEFT = new Set(["ar", "he", "fa", "ur"]);

/** Which way `language` is written — the app sets it on its own outermost element, whatever the page's direction. */
export function direction(language: Language): "ltr" | "rtl" {
    return RIGHT_TO_LEFT.has(language.split("-")[0] ?? language) ? "rtl" : "ltr";
}

const tables = import.meta.glob<Record<string, string>>("./l10n/*.json", { import: "default" });

let table = $state<Record<string, string>>({});
let current = $state<Language>("en");
let requested: Language = "en";

/** The regions whose Spanish is Latin America's (`es-419`): Latin America itself (`419`), its countries and the US. */
const LATIN_AMERICAN_SPANISH = new Set([
    "419",
    "ar",
    "bo",
    "br",
    "bz",
    "cl",
    "co",
    "cr",
    "cu",
    "do",
    "ec",
    "gt",
    "hn",
    "mx",
    "ni",
    "pa",
    "pe",
    "pr",
    "py",
    "sv",
    "us",
    "uy",
    "ve",
]);

/**
 * One of the app's languages for a language code as pages and browsers write it — `ko`, `ko-KR`, `pt-br` or `pt-BR`,
 * `pt` or `pt-PT` (Portugal's, as for any Portuguese outside Brazil), `es-419` or `es-MX` (Latin America's, as for the
 * Spanish of its countries and of the US) and `es` or `es-ES` (Spain's, as for any other), `zh-hans` or `zh-CN`,
 * `zh-hant` or `zh-TW` — or English.
 */
export function languageFor(code: string | null | undefined): Language {
    const lower = (code ?? "").trim().toLowerCase().replace("_", "-");
    if (!lower) return "en";
    if (lower.startsWith("zh")) {
        return /hant|tw|hk|mo/.test(lower) ? "zh-Hant" : "zh-Hans";
    }
    if (lower === "pt" || lower.startsWith("pt-")) {
        return lower.split("-").includes("br") ? "pt-BR" : "pt-PT";
    }
    if (lower === "es" || lower.startsWith("es-")) {
        return lower
            .split("-")
            .slice(1)
            .some((part) => LATIN_AMERICAN_SPANISH.has(part))
            ? "es-419"
            : "es";
    }
    const base = lower.split("-")[0];
    return LANGUAGES.find((language) => language.toLowerCase() === base) ?? "en";
}

export function language(): Language {
    return current;
}

/** Shows the words in `code`'s language; English while another is loading. */
export async function setLanguage(code: string | null | undefined): Promise<void> {
    const next = languageFor(code);
    requested = next;
    if (next === current) return;
    const load = tables[`./l10n/${next}.json`];
    const loaded = next === "en" || !load ? {} : await load();
    // A newer choice may have come while this one loaded.
    if (requested !== next) return;
    table = loaded;
    current = next;
}

/**
 * `message` in the current language, its placeholders filled in order: `%@` and `%lld`, or numbered — `%1$lld`,
 * `%2$@` — where a language puts them in another order.
 */
export function t(message: string, ...values: (string | number)[]): string {
    const text = table[message] ?? message;
    // In right-to-left text each value is isolated (UAX #9's FSI … PDI, as <bdi> does) — a USB ID, a key's name or a
    // number keeps its own order whatever surrounds it. Made from their code points, which the compiler would warn of
    // in a string literal.
    const [open, close] =
        direction(current) === "rtl" ? [String.fromCharCode(0x2068), String.fromCharCode(0x2069)] : ["", ""];
    let next = 0;
    return text.replace(/%(?:(\d+)\$)?(@|lld|d)/g, (_, position: string | undefined) => {
        const index = position ? Number(position) - 1 : next++;
        return `${open}${String(values[index] ?? "")}${close}`;
    });
}
