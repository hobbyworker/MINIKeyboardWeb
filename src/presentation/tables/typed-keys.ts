// Keys typed on the computer's keyboard, by the browser's name for where the key is (`KeyboardEvent.code`) — the same
// whatever the keyboard's language — as HID keyboard usages, and the modifiers by side.

import { Modifiers } from "$domain";

const usages = new Map<string, number>();

for (let index = 0; index < 26; index++) usages.set(`Key${String.fromCharCode(65 + index)}`, 0x04 + index);
for (let digit = 1; digit <= 9; digit++) usages.set(`Digit${digit}`, 0x1e + digit - 1);
usages.set("Digit0", 0x27);
for (let number = 1; number <= 12; number++) usages.set(`F${number}`, 0x3a + number - 1);
for (let number = 13; number <= 24; number++) usages.set(`F${number}`, 0x68 + number - 13);
for (let digit = 1; digit <= 9; digit++) usages.set(`Numpad${digit}`, 0x59 + digit - 1);

const named: readonly (readonly [string, number])[] = [
    ["Enter", 0x28],
    ["Escape", 0x29],
    ["Backspace", 0x2a],
    ["Tab", 0x2b],
    ["Space", 0x2c],
    ["Minus", 0x2d],
    ["Equal", 0x2e],
    ["BracketLeft", 0x2f],
    ["BracketRight", 0x30],
    ["Backslash", 0x31],
    ["IntlHash", 0x32],
    ["Semicolon", 0x33],
    ["Quote", 0x34],
    ["Backquote", 0x35],
    ["Comma", 0x36],
    ["Period", 0x37],
    ["Slash", 0x38],
    ["CapsLock", 0x39],
    ["PrintScreen", 0x46],
    ["ScrollLock", 0x47],
    ["Pause", 0x48],
    ["Insert", 0x49],
    ["Home", 0x4a],
    ["PageUp", 0x4b],
    ["Delete", 0x4c],
    ["End", 0x4d],
    ["PageDown", 0x4e],
    ["ArrowRight", 0x4f],
    ["ArrowLeft", 0x50],
    ["ArrowDown", 0x51],
    ["ArrowUp", 0x52],
    ["NumLock", 0x53],
    ["NumpadDivide", 0x54],
    ["NumpadMultiply", 0x55],
    ["NumpadSubtract", 0x56],
    ["NumpadAdd", 0x57],
    ["NumpadEnter", 0x58],
    ["Numpad0", 0x62],
    ["NumpadDecimal", 0x63],
    ["IntlBackslash", 0x64],
    ["ContextMenu", 0x65],
    ["NumpadEqual", 0x67],
];
for (const [code, usage] of named) usages.set(code, usage);

/** The modifier keys by `code` — "OSLeft" and "OSRight" as some browsers name the Windows and Command keys. */
const modifiers = new Map<string, Modifiers>([
    ["ControlLeft", Modifiers.CONTROL],
    ["ShiftLeft", Modifiers.SHIFT],
    ["AltLeft", Modifiers.ALT],
    ["MetaLeft", Modifiers.SUPER],
    ["OSLeft", Modifiers.SUPER],
    ["ControlRight", Modifiers.RIGHT_CONTROL],
    ["ShiftRight", Modifiers.RIGHT_SHIFT],
    ["AltRight", Modifiers.RIGHT_ALT],
    ["MetaRight", Modifiers.RIGHT_SUPER],
    ["OSRight", Modifiers.RIGHT_SUPER],
]);

/** What the browser says is held down with a key, whichever side. */
export interface HeldFlags {
    readonly ctrl: boolean;
    readonly shift: boolean;
    readonly alt: boolean;
    readonly meta: boolean;
    /** AltGr, on a layout that has one: Right Alt, which the browser then doesn't call Alt. */
    readonly altGraph?: boolean;
}

export const TypedKeys = {
    /** The usage of the key at `code`, or `null` for one the app has none for — a modifier among them. */
    usage(code: string): number | null {
        return usages.get(code) ?? null;
    },

    /** The modifier at `code`, or `null` when it is no modifier. */
    modifier(code: string): Modifiers | null {
        return modifiers.get(code) ?? null;
    },

    /**
     * The modifiers held: those seen going down, by side, and for a modifier the browser says is held but wasn't seen
     * going down — held before the page had focus — the left one, or for AltGr the right one.
     */
    held(seen: Modifiers, flags: HeldFlags): Modifiers {
        let held = seen;
        const altGraph = flags.altGraph === true;
        const sides: readonly (readonly [boolean, Modifiers, Modifiers, Modifiers?])[] = [
            [flags.ctrl, Modifiers.CONTROL, Modifiers.RIGHT_CONTROL],
            [flags.shift, Modifiers.SHIFT, Modifiers.RIGHT_SHIFT],
            [flags.alt || altGraph, Modifiers.ALT, Modifiers.RIGHT_ALT, flags.alt ? undefined : Modifiers.RIGHT_ALT],
            [flags.meta, Modifiers.SUPER, Modifiers.RIGHT_SUPER],
        ];
        for (const [isHeld, left, right, unseen = left] of sides) {
            if (isHeld && (held & (left | right)) === 0) held |= unseen;
            if (!isHeld) held &= ~(left | right);
        }
        return held;
    },
};
