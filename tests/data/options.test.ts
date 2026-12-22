// Each keyboard's options, in browser storage.

import { describe, expect, it } from "vitest";
import { StorageKeyboardOptions, type KeyValueStorage } from "$data";
import { KeyboardIdentity, KeyboardModel, UsbIdentity } from "$domain";

const K8840 = UsbIdentity.of(0x1189, 0x8840);
const KEY = "minikeyboard.keyboardOptions";

class MemoryStorage implements KeyValueStorage {
    readonly items = new Map<string, string>();

    getItem(key: string): string | null {
        return this.items.get(key) ?? null;
    }

    setItem(key: string, value: string): void {
        this.items.set(key, value);
    }
}

describe("keyboard options", () => {
    it("options are kept by keyboard, as far as it tells", () => {
        const storage = new MemoryStorage();
        const three = KeyboardModel.of(K8840, KeyboardIdentity.of(3, 1, 77));
        const six = KeyboardModel.of(K8840, KeyboardIdentity.of(6, 1, 10));
        const options = new StorageKeyboardOptions(storage);
        expect(options.options(three)).toEqual({ recordFormat: "automatic" });
        options.save({ recordFormat: "legacy" }, three);

        const again = new StorageKeyboardOptions(storage);
        expect(again.options(three)).toEqual({ recordFormat: "legacy" });
        expect(again.options(six)).toEqual({ recordFormat: "automatic" });
        expect(JSON.parse(storage.getItem(KEY) ?? "")).toEqual({ "1189:8840/3-1-77": { recordFormat: "legacy" } });
    });

    it("only what was set is kept", () => {
        const storage = new MemoryStorage();
        const six = KeyboardModel.of(K8840, KeyboardIdentity.of(6, 1, 10));
        const options = new StorageKeyboardOptions(storage);
        options.save({ recordFormat: "automatic" }, six);
        expect(JSON.parse(storage.getItem(KEY) ?? "")).toEqual({ "1189:8840/6-1-10": {} });
        options.save({ recordFormat: "standard" }, six);
        options.save({ recordFormat: "automatic" }, six);
        // Once set, kept — even back at what it starts with.
        expect(JSON.parse(storage.getItem(KEY) ?? "")).toEqual({ "1189:8840/6-1-10": { recordFormat: "automatic" } });
    });

    it("what can't be read is empty", () => {
        const storage = new MemoryStorage();
        const six = KeyboardModel.of(K8840, KeyboardIdentity.of(6, 1, 10));
        storage.setItem(KEY, "{not json");
        expect(new StorageKeyboardOptions(storage).options(six)).toEqual({ recordFormat: "automatic" });
        storage.setItem(KEY, JSON.stringify({ "1189:8840/6-1-10": { recordFormat: "sideways" } }));
        expect(new StorageKeyboardOptions(storage).options(six)).toEqual({ recordFormat: "automatic" });
        expect(new StorageKeyboardOptions(null).options(six)).toEqual({ recordFormat: "automatic" });
    });
});
