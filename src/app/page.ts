// What the page that holds the app says about itself, for an element that wasn't told: its language. Light or dark
// isn't read here — the element takes the CSS colour scheme the page gives it (see App.svelte).

/** An element as far as this reads it: <html>, or an ancestor of the app. */
export interface PageElement {
    getAttribute(name: string): string | null;
}

/** The first language code among `elements`, as an element finds its own: its `lang`, else an ancestor's. */
export function pageLanguage(...elements: (PageElement | null | undefined)[]): string | null {
    for (const element of elements) {
        const code = element?.getAttribute("lang")?.trim();
        if (code) return code;
    }
    return null;
}
