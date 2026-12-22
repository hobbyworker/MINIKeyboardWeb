import { KeyboardModel, KeyboardOptions, RecordFormatChoice, type KeyboardOptionsRepository } from "$domain";
import { readItem, writeItem, type KeyValueStorage } from "./storage";

/** The storage key. */
const OPTIONS_KEY = "minikeyboard.keyboardOptions";

/** What is kept for one keyboard: a value for each option set, none for the others. */
interface Stored {
    readonly recordFormat?: RecordFormatChoice;
}

/**
 * Each keyboard's options in browser storage, as JSON by keyboard ({@link KeyboardModel.storageKey}) — only what the
 * user set; the rest is what the keyboard starts with: `{"1189:8840/3-1-77": {"recordFormat": "legacy"}}`. What
 * can't be read is treated as empty; a write that fails is dropped.
 */
export class StorageKeyboardOptions implements KeyboardOptionsRepository {
    private readonly storage: KeyValueStorage | null;

    constructor(storage: KeyValueStorage | null) {
        this.storage = storage;
    }

    options(model: KeyboardModel): KeyboardOptions {
        const stored = this.load().get(KeyboardModel.storageKey(model));
        return { ...KeyboardOptions.DEFAULTS, ...stored };
    }

    /**
     * Keeps what differs from what the keyboard starts with, and what was kept before — so a default that changes in
     * a later version changes for those who never set it.
     */
    save(options: KeyboardOptions, model: KeyboardModel): void {
        const all = this.load();
        const key = KeyboardModel.storageKey(model);
        const kept = all.get(key) ?? {};
        const stored: Stored = {
            ...kept,
            ...(options.recordFormat !== KeyboardOptions.DEFAULTS.recordFormat || kept.recordFormat !== undefined
                ? { recordFormat: options.recordFormat }
                : {}),
        };
        all.set(key, stored);
        writeItem(this.storage, OPTIONS_KEY, JSON.stringify(Object.fromEntries(all)));
    }

    /** Every entry that reads; one that doesn't is left out. */
    private load(): Map<string, Stored> {
        const parsed = parse(readItem(this.storage, OPTIONS_KEY));
        const all = new Map<string, Stored>();
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return all;
        for (const [key, value] of Object.entries(parsed)) {
            if (typeof value !== "object" || value === null) continue;
            const recordFormat = (value as { recordFormat?: unknown }).recordFormat;
            all.set(key, RecordFormatChoice.is(recordFormat) ? { recordFormat } : {});
        }
        return all;
    }
}

function parse(text: string | null): unknown {
    if (text === null) return null;
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}
