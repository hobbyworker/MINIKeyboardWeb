import { describe, expect, it } from "vitest";
import {
    ControlId,
    KeyAction,
    KeyboardDeviceError,
    KeyboardIdentity,
    KeyMacro,
    KeyStroke,
    MediaKey,
    Modifiers,
    controlKey,
} from "$domain";
import { ControlRef, type KeyboardDrawing, type LayoutPoint } from "$presentation";
import { A, control, fixture, k8840 } from "./fakes";

const KEY1 = ControlRef.key(1);
const KEY2 = ControlRef.key(2);
const KEY3 = ControlRef.key(3);
const NONE = { ctrl: false, shift: false, alt: false, meta: false };

function center(drawing: KeyboardDrawing | null, ref: ControlRef): LayoutPoint {
    const rect = control(drawing, ref).rect;
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

/** A keyboard of six keys and a knob, keys 1–3 in the top row: key 1 types A, key 2 mutes. */
async function sixKeys() {
    const fixed = await fixture();
    fixed.device.identity = KeyboardIdentity.of(6, 1, 10);
    fixed.device.actions = new Map<string, KeyAction>([
        [controlKey(ControlId.key(1)), KeyAction.keys(KeyMacro.of([KeyStroke.of(Modifiers.NONE, A)]))],
        [controlKey(ControlId.key(2)), KeyAction.media(MediaKey.MUTE)],
    ]);
    await fixed.plug(k8840());
    return fixed;
}

describe("arranging", () => {
    it("a key dragged onto another trades with it, and stays selected", async () => {
        const { editor } = await sixKeys();
        const drawing = editor.drawing();
        editor.dragBegan(center(drawing, KEY1));
        expect(editor.selectedControl()).toEqual(KEY1);
        editor.dragMoved(center(drawing, KEY2));
        const dragging = editor.drawing();
        expect(control(dragging, KEY1).isDragged).toBe(true);
        expect(control(dragging, KEY2).isDropTarget).toBe(true);
        expect(dragging?.dragOffset).toEqual({ x: 130, y: 0 });

        editor.dragEnded(center(drawing, KEY2));
        const after = editor.drawing();
        expect(control(after, KEY1).caption).toEqual({ kind: "media", choice: "mute" });
        expect(control(after, KEY2).caption).toEqual({ kind: "presses", text: "A" });
        expect(control(after, KEY1).isChanged).toBe(true);
        expect(after?.dragOffset).toBeNull();
        expect(editor.selectedControl()).toEqual(KEY2);
    });

    it("let go where it started, nothing moves", async () => {
        const { editor } = await sixKeys();
        const drawing = editor.drawing();
        editor.dragBegan(center(drawing, KEY1));
        editor.dragEnded({ x: center(drawing, KEY1).x + 20, y: center(drawing, KEY1).y });
        expect(editor.hasUnsavedChanges()).toBe(false);
        expect(editor.notice()).toBeNull();
    });

    it("a rectangle chooses keys, which move together", async () => {
        const { editor } = await sixKeys();
        const drawing = editor.drawing();
        editor.select(KEY1);
        editor.dragBegan({ x: 270, y: 140 });
        expect(editor.groupCount()).toBe(0);
        editor.dragMoved({ x: 500, y: 200 });
        expect(editor.drawing()?.marquee).toEqual({ x: 270, y: 140, width: 230, height: 60 });
        editor.dragEnded({ x: 500, y: 200 });
        expect(editor.groupCount()).toBe(2);
        expect(editor.selectedControl()).toBeNull();
        expect(control(editor.drawing(), KEY1).isGrouped).toBe(true);
        expect(control(editor.drawing(), KEY2).isGrouped).toBe(true);
        expect(control(editor.drawing(), KEY3).isGrouped).toBe(false);

        // One place to the right: key 3, covered, takes the place left — key 1's, as nothing.
        editor.dragBegan(center(drawing, KEY1));
        expect(control(editor.drawing(), KEY2).isDragged).toBe(true);
        editor.dragEnded(center(drawing, KEY2));
        const after = editor.drawing();
        expect(control(after, KEY1).caption).toEqual({ kind: "nothing" });
        expect(control(after, KEY2).caption).toEqual({ kind: "presses", text: "A" });
        expect(control(after, KEY3).caption).toEqual({ kind: "media", choice: "mute" });
        expect(control(after, KEY2).isGrouped && control(after, KEY3).isGrouped).toBe(true);
        expect(control(after, KEY1).isGrouped).toBe(false);

        // Moved past the edge, they would land on nothing.
        editor.dragBegan(center(drawing, KEY3));
        editor.dragEnded(center(drawing, KEY1));
        expect(editor.notice()).toEqual({ kind: "cannotMoveThere" });

        // Clearing clears them all; selecting one key ends the group.
        editor.clearSelected();
        expect(control(editor.drawing(), KEY3).caption).toEqual({ kind: "nothing" });
        editor.select(KEY1);
        expect(editor.groupCount()).toBe(0);
    });

    it("a rectangle touching one key selects it", async () => {
        const { editor } = await sixKeys();
        editor.dragBegan({ x: 270, y: 140 });
        editor.dragEnded({ x: 300, y: 170 });
        expect(editor.groupCount()).toBe(0);
        expect(editor.selectedControl()).toEqual(KEY1);
    });
});

describe("typing on the computer's keyboard", () => {
    it("keys typed go to the selected key, with the modifiers held", async () => {
        const { editor } = await sixKeys();
        editor.select(KEY3);
        expect(editor.typedKeyDown("KeyC", NONE, false)).toBe(false);
        editor.setTypingKeys(true);

        expect(editor.typedKeyDown("ControlLeft", { ...NONE, ctrl: true }, false)).toBe(true);
        expect(editor.typedKeyDown("KeyC", { ...NONE, ctrl: true }, false)).toBe(true);
        expect(editor.typedKeyDown("KeyC", { ...NONE, ctrl: true }, true)).toBe(true);
        editor.typedKeyUp("KeyC");
        editor.typedKeyUp("ControlLeft");
        expect(control(editor.drawing(), KEY3).caption).toEqual({ kind: "presses", text: "Ctrl+C" });

        // A modifier the browser says is held, though not seen going down, counts as the left one.
        editor.typedKeyDown("KeyS", { ...NONE, shift: true }, false);
        expect(control(editor.drawing(), KEY3).caption).toEqual({ kind: "presses", text: "Ctrl+C Shift+S" });

        // A key the browser names but no keyboard has.
        expect(editor.typedKeyDown("Fn", NONE, false)).toBe(true);
        expect(editor.notice()).toEqual({ kind: "keyNotTaken" });
    });

    it("AltGr is Right Alt, whatever Ctrl comes before it", async () => {
        const { editor } = await sixKeys();
        editor.select(KEY3);
        editor.setTypingKeys(true);
        const altGr = { ...NONE, altGraph: true };
        editor.typedKeyDown("ControlLeft", { ...NONE, ctrl: true }, false);
        editor.typedKeyDown("AltRight", altGr, false);
        editor.typedKeyDown("KeyQ", altGr, false);
        editor.typedKeyUp("KeyQ");
        editor.typedKeyUp("ControlLeft");
        editor.typedKeyUp("AltRight");
        expect(control(editor.drawing(), KEY3).caption).toEqual({ kind: "presses", text: "RAlt+Q" });

        // Alone it makes a modifier key, and held since before the page had focus it still counts.
        editor.select(ControlRef.key(4));
        editor.typedKeyDown("ControlLeft", { ...NONE, ctrl: true }, false);
        editor.typedKeyDown("AltRight", altGr, false);
        editor.typedKeyUp("AltRight");
        expect(editor.selectionState()?.binding).toMatchObject({ kind: "presses", strokes: ["RAlt"] });
        editor.select(ControlRef.key(5));
        editor.typedKeyDown("KeyE", altGr, false);
        expect(editor.selectionState()?.binding).toMatchObject({ kind: "presses", strokes: ["RAlt+E"] });
    });

    it("modifiers pressed and let go with no key between make a modifier key", async () => {
        const { editor } = await sixKeys();
        editor.select(KEY3);
        editor.setTypingKeys(true);
        editor.typedKeyDown("ControlLeft", { ...NONE, ctrl: true }, false);
        editor.typedKeyDown("ShiftRight", { ...NONE, ctrl: true, shift: true }, false);
        editor.typedKeyUp("ShiftRight");
        expect(control(editor.drawing(), KEY3).caption).toEqual({ kind: "unknown" });
        editor.typedKeyUp("ControlLeft");
        expect(editor.selectionState()?.binding).toMatchObject({ kind: "presses", strokes: ["Ctrl+RShift"] });

        // A key typed first, then a modifier alone: the modifier is a stroke of its own.
        editor.select(ControlRef.key(4));
        editor.typedKeyDown("KeyA", NONE, false);
        editor.typedKeyUp("KeyA");
        editor.typedKeyDown("ControlLeft", { ...NONE, ctrl: true }, false);
        editor.typedKeyUp("ControlLeft");
        expect(editor.notice()).toEqual({ kind: "modifiersOnlyAlone" });

        editor.setTypingKeys(false);
        expect(editor.isTypingKeys()).toBe(false);
        expect(editor.typedKeyUp("ControlLeft")).toBe(false);
    });
});

describe("communication", () => {
    it("a type not tried is talked to as it answers, and can be talked to another way", async () => {
        const { editor, device, options, plug } = await fixture();
        device.identity = KeyboardIdentity.of(3, 1, 77);
        device.readsIn = ["legacy"];
        await plug(k8840());
        expect(editor.keyboardInfo()?.commands).toBe("legacy");
        expect(editor.keyboardInfo()?.communication).toEqual({
            choice: "automatic",
            inUse: "legacy",
            settlement: "answered",
        });
        expect(editor.notice()).toEqual({ kind: "untestedFirmware", type: 77 });
        expect(editor.canChangeCommunication()).toBe(true);

        // Another way reads it again — asked first while changes would go.
        editor.select(KEY1);
        editor.assignMedia("mute");
        editor.setCommunication("standard");
        expect(editor.pendingSwitch()).toEqual({ kind: "communication", choice: "standard" });
        device.failRead = KeyboardDeviceError.noReply();
        editor.confirmSwitch();
        await new Promise((resolve) => setTimeout(resolve, 0));
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(options.kept.get("1189:8840/3-1-77")).toEqual({ recordFormat: "standard" });
        expect(editor.keyboardInfo()?.communication).toEqual({
            choice: "standard",
            inUse: "standard",
            settlement: "chosen",
        });
        expect(editor.hasUnsavedChanges()).toBe(false);
        expect(editor.selectedControl()).toBeNull();
        expect(editor.notice()).toEqual({ kind: "readFailedTryOtherFormat" });

        // Back to automatic, at once with nothing to lose.
        device.failRead = null;
        editor.setCommunication("automatic");
        expect(editor.pendingSwitch()).toBeNull();
        await new Promise((resolve) => setTimeout(resolve, 0));
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(editor.keyboardInfo()?.communication?.inUse).toBe("legacy");
        expect(options.kept.get("1189:8840/3-1-77")).toEqual({ recordFormat: "automatic" });
    });

    /** The 514C:8850 read in legacy records answers fewer than asked: in a chosen format that points at the choice. */
    it("a short read in a chosen format points at the choice", async () => {
        const { editor, device } = await sixKeys();
        await new Promise((resolve) => setTimeout(resolve, 0));
        device.unread = [ControlId.key(6)];
        editor.setCommunication("legacy");
        await new Promise((resolve) => setTimeout(resolve, 0));
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(editor.keyboardInfo()?.communication?.settlement).toBe("chosen");
        expect(editor.notice()).toEqual({ kind: "readFailedTryOtherFormat" });

        // By the type again, the same short read is only that.
        editor.setCommunication("automatic");
        await new Promise((resolve) => setTimeout(resolve, 0));
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(editor.keyboardInfo()?.communication?.settlement).toBe("byType");
        expect(editor.notice()).toEqual({ kind: "readIncomplete" });
    });

    it("a keyboard that doesn't answer has no communication to choose", async () => {
        const { editor, plug } = await fixture();
        await plug(k8840());
        expect(editor.canChangeCommunication()).toBe(false);
        expect(editor.keyboardInfo()?.communication).toBeNull();
    });
});
