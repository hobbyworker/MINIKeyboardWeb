import { formatUsbIdentity, type KeyboardIdentity, type RecordFormat, type UsbIdentity } from "./keyboards";

/**
 * Which keyboard a keyboard's options belong to — as far as the keyboard tells: its USB ID and its answer to
 * identification, or its USB ID alone when it doesn't answer. Two keyboards that tell the same share their options:
 * these keyboards carry no serial number.
 */
export interface KeyboardModel {
    readonly usb: UsbIdentity;
    readonly identity: KeyboardIdentity | null;
}

export const KeyboardModel = {
    of(usb: UsbIdentity, identity: KeyboardIdentity | null): KeyboardModel {
        return { usb, identity };
    },

    /** How it is kept: "1189:8840/3-1-77", or "1189:8840" for a keyboard that doesn't answer. */
    storageKey(model: KeyboardModel): string {
        const usb = formatUsbIdentity(model.usb);
        const identity = model.identity;
        return identity === null ? usb : `${usb}/${identity.keyCount}-${identity.knobCount}-${identity.kind}`;
    },
};

/**
 * How a keyboard that answers identification is talked to.
 *
 * - `automatic`: by its type — 10 and above the standard records, below 10 the legacy ones. A type the app hasn't
 *   been tried on is asked in that format first and, when it doesn't answer, in the other.
 * - `legacy` · `standard`: in that format, whatever the type.
 */
export type RecordFormatChoice = "automatic" | "legacy" | "standard";

export const RecordFormatChoice = {
    ALL: ["automatic", "legacy", "standard"] as readonly RecordFormatChoice[],

    is(value: unknown): value is RecordFormatChoice {
        return value === "automatic" || value === "legacy" || value === "standard";
    },

    /** The format chosen, or `null` for automatic. */
    format(choice: RecordFormatChoice): RecordFormat | null {
        return choice === "automatic" ? null : choice;
    },
};

/** What the user set for one keyboard ({@link KeyboardModel}). */
export interface KeyboardOptions {
    readonly recordFormat: RecordFormatChoice;
}

export const KeyboardOptions = {
    /** What a keyboard starts with. */
    DEFAULTS: { recordFormat: "automatic" } as KeyboardOptions,
};
