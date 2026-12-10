// What the app element gives the interface besides the view models.

import type { Component } from "svelte";
import type { Language } from "./l10n.svelte";

/** The computer the page runs on — the names of modifier keys, and how a keyboard is allowed (udev on Linux). */
export type Platform = "mac" | "windows" | "linux" | "other";

/** What a build's part is given: the language the app is showing. */
export interface PartProps {
    language: Language;
}

/** What a build's footer is given — the same as every part. */
export type FooterProps = PartProps;

/** A component drawn at the bottom of the app, in its colours (the `--mk-*` properties). */
export type AppFooter = Component<FooterProps>;

/** A component drawn in the header, before the main menu — a button, say, and what it opens. */
export type AppHeaderItem = Component<PartProps>;

/** A component drawn under the header — a line that comes and goes: it draws nothing while it has nothing to say. */
export type AppNotice = Component<PartProps>;
