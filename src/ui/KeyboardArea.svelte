<script lang="ts">
    // The connected keyboard as the view model draws it, turned the way it sits. The body and the caps are drawn; over
    // each cap lies a button — for clicking, focus, its tooltip and its name for assistive tools. A key shows its number
    // and what it does; a knob's actions show which way they turn.
    //
    // Dragging over it with the mouse: a key dragged onto another trades with it; from an empty place, a rectangle
    // chooses the keys it touches, which then move together. What is dragged stays faint in place, and a copy follows
    // the pointer.
    import {
        ActionCaption,
        ControlRef,
        type ControlDrawing,
        type EditorModel,
        type LayoutPoint,
        type Rgb,
    } from "$presentation";
    import Icon from "./Icon.svelte";
    import { t } from "./l10n.svelte";
    import type { Live } from "./live.svelte";
    import { captionText, controlTitle } from "./names";

    let { ed }: { ed: Live<EditorModel> } = $props();

    /** Room around the keyboard, in the drawing's units — for the outline and the simulator's badge. */
    const PADDING = 26;
    /** The tallest the drawing grows, in pixels; and the most a unit of the drawing becomes. */
    const MAX_HEIGHT = 380;
    const MAX_SCALE = 1.15;
    /** How far the pointer goes, in pixels, before a press becomes a drag. */
    const DRAG_DISTANCE = 4;

    const id = $props.id();
    const editor = $derived(ed.model);
    const drawing = $derived(ed.read((e) => e.drawing()));
    const ready = $derived(ed.read((e) => e.isReady()));
    const hasLayout = $derived(ed.read((e) => e.hasLayout()));
    const simulated = $derived(ed.read((e) => e.activeSimulatorId() !== null));

    const view = $derived.by(() => {
        if (drawing === null) return null;
        const { bounds } = drawing;
        const box = {
            x: bounds.x - PADDING,
            y: bounds.y - PADDING,
            width: bounds.width + 2 * PADDING,
            height: bounds.height + 2 * PADDING,
        };
        return {
            box,
            maxWidth: Math.min((MAX_HEIGHT * box.width) / box.height, box.width * MAX_SCALE),
            /** About 15 of the drawing's units: a key holds three lines of eight characters or so. */
            font: 1500 / box.width,
        };
    });

    function percent(value: number, whole: number): string {
        return `${(value / whole) * 100}%`;
    }

    function lighten(color: Rgb, amount: number): string {
        const up = (channel: number) => Math.round(channel + (255 - channel) * amount);
        return `rgb(${up(color.red)} ${up(color.green)} ${up(color.blue)})`;
    }

    function tooltip(control: ControlDrawing): string {
        const title = controlTitle(ControlRef.title(control.control));
        return ActionCaption.isAssigned(control.caption) ? `${title}: ${captionText(control.caption)}` : title;
    }

    /** The outline: the accent when selected or chosen with others; on a knob, green when it does something. */
    function outline(control: ControlDrawing): { color: string; width: number } {
        if (control.isSelected || control.isGrouped) return { color: "var(--mk-canvas-selection)", width: 3 };
        if (control.face.kind === "knob") {
            return ActionCaption.isAssigned(control.caption)
                ? { color: "rgb(51 209 122 / 0.75)", width: 1.5 }
                : { color: "rgb(255 255 255 / 0.15)", width: 1.5 };
        }
        return { color: "rgb(255 255 255 / 0.15)", width: 1 };
    }

    let board: HTMLDivElement | undefined = $state();
    /** A press that may become a drag: where it went down, and whether it has moved far enough to be one. */
    let press: { pointer: number; x: number; y: number; dragging: boolean } | null = null;
    /** A drag just ended: the click that follows it isn't one. */
    let swallowClick = false;

    /** Where `event` is, in the drawing's space. */
    function pointAt(event: { clientX: number; clientY: number }): LayoutPoint | null {
        if (board === undefined || view === null) return null;
        const bounds = board.getBoundingClientRect();
        if (bounds.width === 0 || bounds.height === 0) return null;
        return {
            x: view.box.x + ((event.clientX - bounds.left) / bounds.width) * view.box.width,
            y: view.box.y + ((event.clientY - bounds.top) / bounds.height) * view.box.height,
        };
    }

    function pointerDown(event: PointerEvent): void {
        swallowClick = false;
        if (!ready || event.button !== 0 || !event.isPrimary) return;
        press = { pointer: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
    }

    function pointerMove(event: PointerEvent): void {
        if (press === null || event.pointerId !== press.pointer) return;
        // Let go where the board couldn't see it — past its edge, or in another window.
        if ((event.buttons & 1) === 0) {
            pointerCancel();
            return;
        }
        if (!press.dragging) {
            if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < DRAG_DISTANCE) return;
            const start = pointAt({ clientX: press.x, clientY: press.y });
            if (start === null) return;
            press.dragging = true;
            board?.setPointerCapture(event.pointerId);
            editor.dragBegan(start);
        }
        const point = pointAt(event);
        if (point !== null) editor.dragMoved(point);
    }

    function pointerUp(event: PointerEvent): void {
        if (press === null || event.pointerId !== press.pointer) return;
        const dragging = press.dragging;
        press = null;
        if (!dragging) return;
        swallowClick = true;
        const point = pointAt(event);
        if (point === null) editor.dragCancelled();
        else editor.dragEnded(point);
    }

    function pointerCancel(): void {
        if (press?.dragging) editor.dragCancelled();
        press = null;
    }

    function click(event: MouseEvent): void {
        if (!swallowClick) return;
        swallowClick = false;
        event.preventDefault();
        event.stopPropagation();
    }

    function fill(control: ControlDrawing, index: number): string {
        if (control.face.kind === "key") return control.ledColor ? `url(#${id}-led-${index})` : `url(#${id}-key)`;
        return control.face.action === "press" ? `url(#${id}-press)` : `url(#${id}-turn)`;
    }
</script>

<section class="area" aria-label={t("Keyboard")}>
    {#if drawing !== null && view !== null}
        <div class="stage">
            <!-- Dragging is for the mouse; each control's button is what the keyboard and assistive tools reach. -->
            <!-- svelte-ignore a11y_no_static_element_interactions -->
            <div
                bind:this={board}
                class="board"
                dir="ltr"
                class:dim={!ready}
                class:arranging={ready}
                onpointerdown={pointerDown}
                onpointermove={pointerMove}
                onpointerup={pointerUp}
                onpointercancel={pointerCancel}
                onlostpointercapture={pointerCancel}
                onclickcapture={click}
                style:width="min(100%, {view.maxWidth}px)"
                style:aspect-ratio="{view.box.width} / {view.box.height}"
                style:--font="clamp(9px, {view.font}cqw, 15px)"
            >
                <svg
                    class="drawing"
                    viewBox="{view.box.x} {view.box.y} {view.box.width} {view.box.height}"
                    aria-hidden="true"
                    focusable="false"
                >
                    <defs>
                        <linearGradient id="{id}-body" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stop-color="#474747" />
                            <stop offset="1" stop-color="#303030" />
                        </linearGradient>
                        <linearGradient id="{id}-key" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stop-color="#757575" />
                            <stop offset="1" stop-color="#616161" />
                        </linearGradient>
                        <linearGradient id="{id}-press" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stop-color="#808080" />
                            <stop offset="1" stop-color="#6b6b6b" />
                        </linearGradient>
                        <linearGradient id="{id}-turn" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stop-color="#666666" />
                            <stop offset="1" stop-color="#525252" />
                        </linearGradient>
                        {#each drawing.controls as control, index (ControlRef.id(control.control))}
                            {#if control.ledColor}
                                <linearGradient id="{id}-led-{index}" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stop-color={lighten(control.ledColor, 0.12)} />
                                    <stop offset="1" stop-color={lighten(control.ledColor, 0)} />
                                </linearGradient>
                            {/if}
                        {/each}
                    </defs>
                    <rect
                        class="body"
                        x={drawing.frame.x}
                        y={drawing.frame.y}
                        width={drawing.frame.width}
                        height={drawing.frame.height}
                        rx="24"
                        fill="url(#{id}-body)"
                    />
                    {#if simulated}
                        <rect
                            x={drawing.frame.x}
                            y={drawing.frame.y}
                            width={drawing.frame.width}
                            height={drawing.frame.height}
                            rx="24"
                            fill="none"
                            stroke="var(--mk-simulator)"
                            stroke-width="4"
                            vector-effect="non-scaling-stroke"
                        />
                    {/if}
                    {#each drawing.controls as control, index (ControlRef.id(control.control))}
                        {@const line = outline(control)}
                        <g opacity={control.isDragged ? 0.35 : 1}>
                            {#if control.face.kind === "key"}
                                <rect
                                    x={control.rect.x}
                                    y={control.rect.y}
                                    width={control.rect.width}
                                    height={control.rect.height}
                                    rx="12"
                                    fill={fill(control, index)}
                                    stroke={line.color}
                                    stroke-width={line.width}
                                    vector-effect="non-scaling-stroke"
                                />
                            {:else}
                                <circle
                                    cx={control.rect.x + control.rect.width / 2}
                                    cy={control.rect.y + control.rect.height / 2}
                                    r={Math.min(control.rect.width, control.rect.height) / 2}
                                    fill={fill(control, index)}
                                    stroke={line.color}
                                    stroke-width={line.width}
                                    vector-effect="non-scaling-stroke"
                                />
                            {/if}
                        </g>
                    {/each}
                    {#each drawing.controls.filter((control) => control.isDropTarget) as control (ControlRef.id(control.control))}
                        {#if control.face.kind === "key"}
                            <rect
                                class="target"
                                x={control.rect.x}
                                y={control.rect.y}
                                width={control.rect.width}
                                height={control.rect.height}
                                rx="12"
                                vector-effect="non-scaling-stroke"
                            />
                        {:else}
                            <circle
                                class="target"
                                cx={control.rect.x + control.rect.width / 2}
                                cy={control.rect.y + control.rect.height / 2}
                                r={Math.min(control.rect.width, control.rect.height) / 2}
                                vector-effect="non-scaling-stroke"
                            />
                        {/if}
                    {/each}
                </svg>
                {#each drawing.controls as control (ControlRef.id(control.control))}
                    {@const label = tooltip(control)}
                    <button
                        type="button"
                        class="control"
                        class:knob={control.face.kind === "knob"}
                        class:lit={control.ledColor !== null}
                        style:left={percent(control.rect.x - view.box.x, view.box.width)}
                        style:top={percent(control.rect.y - view.box.y, view.box.height)}
                        style:width={percent(control.rect.width, view.box.width)}
                        style:height={percent(control.rect.height, view.box.height)}
                        title={label}
                        aria-label={label}
                        aria-pressed={control.isSelected || control.isGrouped}
                        disabled={!ready}
                        class:faint={control.isDragged}
                        onclick={() => editor.select(control.control)}
                    >
                        {#if control.face.kind === "key"}
                            <span class="number" aria-hidden="true">{control.face.number}</span>
                            <span class="caption" aria-hidden="true"
                                ><span dir="auto">{captionText(control.caption)}</span></span
                            >
                        {:else}
                            <Icon
                                name={control.face.action === "press"
                                    ? "press"
                                    : control.face.action === "rotateLeft" || control.face.action === "pressRotateLeft"
                                      ? "rotateLeft"
                                      : "rotateRight"}
                            />
                        {/if}
                        {#if control.isChanged}
                            <span class="changed" aria-hidden="true"></span>
                        {/if}
                    </button>
                {/each}
                {#if drawing.dragOffset !== null}
                    {@const offset = drawing.dragOffset}
                    {#each drawing.controls.filter((control) => control.isDragged) as control (ControlRef.id(control.control))}
                        <div
                            class="control ghost"
                            class:knob={control.face.kind === "knob"}
                            aria-hidden="true"
                            style:left={percent(control.rect.x + offset.x - view.box.x, view.box.width)}
                            style:top={percent(control.rect.y + offset.y - view.box.y, view.box.height)}
                            style:width={percent(control.rect.width, view.box.width)}
                            style:height={percent(control.rect.height, view.box.height)}
                        >
                            {#if control.face.kind === "key"}
                                <span class="number">{control.face.number}</span>
                                <span class="caption"><span dir="auto">{captionText(control.caption)}</span></span>
                            {:else}
                                <Icon
                                    name={control.face.action === "press"
                                        ? "press"
                                        : control.face.action === "rotateLeft" ||
                                            control.face.action === "pressRotateLeft"
                                          ? "rotateLeft"
                                          : "rotateRight"}
                                />
                            {/if}
                        </div>
                    {/each}
                {/if}
                {#if drawing.marquee !== null}
                    <div
                        class="marquee"
                        aria-hidden="true"
                        style:left={percent(drawing.marquee.x - view.box.x, view.box.width)}
                        style:top={percent(drawing.marquee.y - view.box.y, view.box.height)}
                        style:width={percent(drawing.marquee.width, view.box.width)}
                        style:height={percent(drawing.marquee.height, view.box.height)}
                    ></div>
                {/if}
                {#if simulated}
                    <span
                        class="badge"
                        style:left={percent(drawing.frame.x + drawing.frame.width / 2 - view.box.x, view.box.width)}
                        style:top={percent(drawing.frame.y - view.box.y, view.box.height)}>{t("Simulator")}</span
                    >
                {/if}
            </div>
        </div>
    {:else}
        <div class="empty">
            <Icon name="keyboard" size={40} />
            <p>{t("Keys appear here once the keyboard is connected.")}</p>
        </div>
    {/if}
    {#if hasLayout}
        <div class="layout-buttons">
            <button
                type="button"
                class="btn osd round"
                title={t("Rotate")}
                aria-label={t("Rotate")}
                onclick={() => editor.rotate()}><Icon name="rotateRight" /></button
            >
            <button type="button" class="btn osd" onclick={() => editor.setChoosingLayout(true)}>{t("Shape…")}</button>
        </div>
    {/if}
</section>

<style>
    .area {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-height: 230px;
        padding: 10px 16px;
        border: 1px solid var(--mk-line);
        border-radius: 14px;
        background: var(--mk-surface);
        box-sizing: border-box;
    }

    .stage {
        display: flex;
        justify-content: center;
        padding-bottom: 40px;
    }

    .board {
        position: relative;
        container-type: inline-size;
        transition: opacity 0.15s;
    }

    .board.dim {
        opacity: 0.45;
    }

    /* The pointer drags here rather than scrolling the page or choosing text. */
    .board.arranging {
        touch-action: none;
        user-select: none;
    }

    .drawing {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
    }

    .body {
        filter: drop-shadow(0 3px 8px rgb(0 0 0 / 0.3));
    }

    .control {
        position: absolute;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: 12%;
        background: none;
        color: white;
        font: inherit;
        font-size: var(--font);
        line-height: 1.2;
        cursor: pointer;
        overflow: hidden;
    }

    .control:disabled {
        cursor: default;
    }

    .control:hover:not(:disabled) {
        background: rgb(255 255 255 / 0.07);
    }

    .control:focus-visible {
        outline: 2px solid var(--mk-canvas-selection);
        outline-offset: 2px;
        overflow: visible;
    }

    .control.knob {
        align-items: center;
        justify-content: center;
        border-radius: 50%;
    }

    .control.knob :global(.icon) {
        width: 44%;
        height: 44%;
    }

    .number {
        align-self: flex-start;
        padding: 0.3em 0 0 0.5em;
        color: #66db66;
        font-weight: 700;
    }

    .lit .number {
        color: white;
        text-shadow: 0 0 2px rgb(0 0 0 / 0.8);
    }

    .caption {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        min-height: 0;
        padding: 0 0.25em 0.4em;
    }

    .caption > span {
        display: -webkit-box;
        overflow: hidden;
        font-weight: 500;
        text-align: center;
        text-shadow: 0 0 2px rgb(0 0 0 / 0.7);
        overflow-wrap: anywhere;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        line-clamp: 3;
    }

    .control.faint {
        opacity: 0.35;
    }

    .ghost {
        z-index: 1;
        background: linear-gradient(#757575, #616161);
        box-shadow: 0 4px 12px rgb(0 0 0 / 0.35);
        opacity: 0.85;
        pointer-events: none;
    }

    .ghost.knob {
        background: linear-gradient(#808080, #6b6b6b);
    }

    .target {
        fill: none;
        stroke: var(--mk-canvas-selection);
        stroke-width: 3;
        stroke-dasharray: 6 4;
    }

    .marquee {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        border: 1px solid var(--mk-canvas-selection);
        background: color-mix(in srgb, var(--mk-canvas-selection) 15%, transparent);
        pointer-events: none;
    }

    .changed {
        position: absolute;
        top: 5px;
        right: 5px;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #ff7800;
    }

    /* On the circle's edge, up and to the right — the corner of the button is outside the knob. */
    .knob .changed {
        top: calc(14.6% - 3.5px);
        right: calc(14.6% - 3.5px);
    }

    .badge {
        position: absolute;
        padding: 2px 12px 3px;
        border-radius: 6px;
        background: var(--mk-simulator);
        color: white;
        font-size: 0.9em;
        font-weight: 700;
        line-height: 1.4;
        transform: translate(-50%, -50%);
        white-space: nowrap;
        pointer-events: none;
    }

    .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 24px 8px;
        color: var(--mk-dim);
        text-align: center;
    }

    .empty p {
        margin: 0;
    }

    .layout-buttons {
        position: absolute;
        inset-inline-end: 10px;
        bottom: 10px;
        display: flex;
        gap: 6px;
    }
</style>
