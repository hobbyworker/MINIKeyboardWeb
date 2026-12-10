// For a build that extends the app — parts of its own: subclass MiniKeyboardElement, give it headerItem(), notice() or
// footer(), and define it with defineMiniKeyboard; the app's Popover is here for a part that opens one. And for a page
// that counts what happens: the EVENT name and its detail. Importing this module defines nothing; main.ts is the module
// that does.

export { defineMiniKeyboard, EVENT, MiniKeyboardElement, TAG } from "./element.svelte";
export type { EditorEvent as MiniKeyboardEventDetail } from "$presentation";
export { LANGUAGES, type Language } from "$ui/l10n.svelte";
export { default as Popover } from "$ui/Popover.svelte";
export type { AppFooter, AppHeaderItem, AppNotice, FooterProps, PartProps } from "$ui/props";
