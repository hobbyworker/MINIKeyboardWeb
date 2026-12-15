// Keeps the dependencies of a web part pointing inward: the domain needs nothing; the data layer and the presentation
// need the domain only; the interface needs the presentation only; the app, which puts them together, needs any of them.
// The compiler holds the other half for the inner three (a tsc -b project each, no DOM lib in the domain and the
// presentation); svelte-check does not follow project references, so this script holds the direction for ui and app.
//
//   node scripts/check-layers.mjs     prints every import that points the wrong way, and fails if there is one
//
// The original is DevGuide's Architecture/tools/web/check-layers.mjs: a copy is never edited, `tools/sync <product>`
// replaces it. What is the product's own — the packages each layer may import — is in scripts/architecture.json:
//
//   { "packages": { "ui": ["svelte"], "app": ["svelte"], "data": ["fflate"] } }
//
// A layer is a folder right under src/ (its own subfolders are part of it). A file right under src/ is in no layer.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const settings = join(root, "scripts", "architecture.json");

/** What each layer may import of the other layers. */
const layers = {
    domain: [],
    data: ["domain"],
    presentation: ["domain"],
    ui: ["presentation"],
    app: ["domain", "data", "presentation", "ui"],
};
const aliases = { $domain: "domain", $data: "data", $presentation: "presentation", $ui: "ui" };

function fail(text) {
    console.error(text);
    process.exit(1);
}

if (!existsSync(settings))
    fail(`${relative(root, settings)} is missing — it names the packages each layer may import (DevGuide Architecture/WEB.md 3)`);
let packages;
try {
    packages = JSON.parse(readFileSync(settings, "utf8")).packages ?? {};
} catch (error) {
    fail(`${relative(root, settings)} is not JSON: ${error.message}`);
}
for (const layer of Object.keys(packages)) {
    if (!(layer in layers)) fail(`${relative(root, settings)}: no layer named ${layer} (${Object.keys(layers).join(", ")})`);
    if (!Array.isArray(packages[layer])) fail(`${relative(root, settings)}: packages.${layer} is not a list`);
}
for (const layer of ["domain", "presentation"]) {
    if ((packages[layer] ?? []).length) fail(`${relative(root, settings)}: the ${layer} may import no package`);
}

function* files(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        const path = join(directory, entry.name);
        if (entry.isDirectory()) yield* files(path);
        else if (/\.(ts|svelte)$/.test(entry.name)) yield path;
    }
}

const layerOf = (path) => {
    const parts = relative(src, path).split(sep);
    return parts.length > 1 ? parts[0] : undefined;
};
const specifiers = (text) =>
    [
        ...text.matchAll(
            /(?:\bimport\s[^'"]*?from\s*|\bimport\s*\(\s*|\bimport\s+|\bexport\s[^'"]*?from\s*)["']([^"']+)["']/g,
        ),
    ].map((match) => match[1]);

const problems = [];
for (const file of files(src)) {
    const layer = layerOf(file);
    if (!(layer in layers)) {
        problems.push(`${relative(root, file)}: not in a layer (${Object.keys(layers).join(", ")})`);
        continue;
    }
    for (const specifier of specifiers(readFileSync(file, "utf8"))) {
        let target;
        if (specifier.startsWith(".")) target = layerOf(resolve(dirname(file), specifier));
        else {
            const alias = Object.keys(aliases).find((name) => specifier === name || specifier.startsWith(name + "/"));
            if (alias) target = aliases[alias];
            else {
                const name = specifier.startsWith("@")
                    ? specifier.split("/").slice(0, 2).join("/")
                    : specifier.split("/")[0];
                if (!(packages[layer] ?? []).includes(name))
                    problems.push(`${relative(root, file)}: ${layer} imports the package ${specifier}`);
                continue;
            }
        }
        if (target !== layer && !layers[layer].includes(target)) {
            problems.push(`${relative(root, file)}: ${layer} imports ${target ?? "a file outside the layers"} (${specifier})`);
        }
    }
}

if (problems.length) fail(problems.join("\n"));
console.log("layers: every import points inward");
