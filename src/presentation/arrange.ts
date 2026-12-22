// Dragging over the keyboard: where a point falls, and where controls dragged together land. Points and rectangles are
// in the drawing's space — the keyboard as drawn, turned.

import { controlKey, type ControlId, type ControlMove, type KeyboardLayout } from "$domain";
import type { LayoutGeometry } from "./drawing/geometry";
import { LayoutRect } from "./drawing/rect";
import type { LayoutPoint } from "./screen-state";

/** The control drawn at `point`, a little beyond its edge included — the nearest when two are that close. */
export function controlAt(point: LayoutPoint, geometry: LayoutGeometry, layout: KeyboardLayout): ControlId | null {
    let best: ControlId | null = null;
    let bestDistance = Infinity;
    for (const control of layout.controls) {
        const rect = geometry.rect(control);
        if (rect === null) continue;
        const slack = Math.min(rect.width, rect.height) * 0.1;
        if (
            point.x < rect.x - slack ||
            point.x > rect.x + rect.width + slack ||
            point.y < rect.y - slack ||
            point.y > rect.y + rect.height + slack
        ) {
            continue;
        }
        const distance = Math.hypot(point.x - midX(rect), point.y - midY(rect));
        if (distance < bestDistance) {
            best = control;
            bestDistance = distance;
        }
    }
    return best;
}

/**
 * What dropping `controls`, dragged by `anchor`, onto `target` does: what each control takes. Each control moves
 * by the distance from the anchor to the target, onto the control drawn there; the controls they cover take the places
 * they left, in the order the keyboard reads. `null` when one of them lands on nothing.
 */
export function movesOnto(
    controls: readonly ControlId[],
    anchor: ControlId,
    target: ControlId,
    geometry: LayoutGeometry,
    layout: KeyboardLayout,
): ControlMove[] | null {
    const from = geometry.rect(anchor);
    const to = geometry.rect(target);
    if (from === null || to === null) return null;
    const dx = midX(to) - midX(from);
    const dy = midY(to) - midY(from);
    const landing = new Map<string, ControlId>();
    const moves: ControlMove[] = [];
    for (const control of controls) {
        const rect = geometry.rect(control);
        const spot = rect === null ? null : controlAt({ x: midX(rect) + dx, y: midY(rect) + dy }, geometry, layout);
        if (spot === null || landing.has(controlKey(spot))) return null;
        landing.set(controlKey(spot), spot);
        moves.push({ control: spot, source: control });
    }
    const order = (a: ControlId, b: ControlId) => {
        const ra = geometry.rect(a);
        const rb = geometry.rect(b);
        const ya = Math.round(ra === null ? 0 : midY(ra));
        const yb = Math.round(rb === null ? 0 : midY(rb));
        if (ya !== yb) return ya - yb;
        return Math.round(ra === null ? 0 : midX(ra)) - Math.round(rb === null ? 0 : midX(rb));
    };
    const moved = new Set(controls.map(controlKey));
    const left = controls.filter((control) => !landing.has(controlKey(control))).sort(order);
    const covered = [...landing.values()].filter((spot) => !moved.has(controlKey(spot))).sort(order);
    left.forEach((place, index) => {
        const control = covered[index];
        if (control !== undefined) moves.push({ control: place, source: control });
    });
    return moves;
}

/** The rectangle two corners span. */
export function spanned(a: LayoutPoint, b: LayoutPoint): LayoutRect {
    return LayoutRect.of(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(a.x - b.x), Math.abs(a.y - b.y));
}

export function intersects(a: LayoutRect, b: LayoutRect): boolean {
    return a.x <= b.x + b.width && b.x <= a.x + a.width && a.y <= b.y + b.height && b.y <= a.y + a.height;
}

function midX(rect: LayoutRect): number {
    return rect.x + rect.width / 2;
}

function midY(rect: LayoutRect): number {
    return rect.y + rect.height / 2;
}
