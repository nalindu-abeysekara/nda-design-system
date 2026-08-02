import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const dist = join(root, "dist");

const primitives = JSON.parse(
  await readFile(join(root, "src/primitives.json"), "utf8"),
);
const semantic = JSON.parse(
  await readFile(join(root, "src/semantic.json"), "utf8"),
);

function flatten(obj, prefix = []) {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    const path = [...prefix, key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(out, flatten(value, path));
    } else {
      out[path.join(".")] = value;
    }
  }
  return out;
}

function toCssVar(path) {
  return `--nda-${path.replace(/\./g, "-")}`;
}

function resolveRef(value, primitiveFlat) {
  if (typeof value !== "string") return value;
  const match = value.match(/^\{(.+)\}$/);
  if (!match) return value;
  const resolved = primitiveFlat[match[1]];
  if (resolved == null) {
    throw new Error(`Unknown token reference: ${value}`);
  }
  return resolved;
}

const primitiveFlat = flatten(primitives);
const sharedFlat = Object.fromEntries(
  Object.entries(primitiveFlat).filter(
    ([key]) => !key.startsWith("color."),
  ),
);

function themeCss(mode) {
  const semanticFlat = flatten(semantic[mode]);
  const lines = [`:root[data-theme="${mode}"], .nda-theme-${mode} {`];
  for (const [path, value] of Object.entries(semanticFlat)) {
    lines.push(`  ${toCssVar(path)}: ${resolveRef(value, primitiveFlat)};`);
  }
  for (const [path, value] of Object.entries(sharedFlat)) {
    lines.push(`  ${toCssVar(path)}: ${value};`);
  }
  lines.push("}");
  return `${lines.join("\n")}\n`;
}

function primitivesCss() {
  const lines = [":root {"];
  for (const [path, value] of Object.entries(primitiveFlat)) {
    lines.push(`  ${toCssVar(`primitive.${path}`)}: ${value};`);
  }
  lines.push("}");
  return `${lines.join("\n")}\n`;
}

const lightCss = themeCss("light");
const darkCss = themeCss("dark");
const baseCss = [
  "/* NDA Design System tokens — generated; do not edit */",
  primitivesCss().trimEnd(),
  "",
  "/* Default theme */",
  lightCss
    .replace(':root[data-theme="light"], .nda-theme-light', ":root, :root[data-theme=\"light\"], .nda-theme-light")
    .trimEnd(),
  "",
  darkCss.trimEnd(),
  "",
].join("\n");

const jsTokens = {
  primitives,
  semantic: {
    light: Object.fromEntries(
      Object.entries(flatten(semantic.light)).map(([k, v]) => [
        k,
        resolveRef(v, primitiveFlat),
      ]),
    ),
    dark: Object.fromEntries(
      Object.entries(flatten(semantic.dark)).map(([k, v]) => [
        k,
        resolveRef(v, primitiveFlat),
      ]),
    ),
  },
  cssVar: (path) => `var(${toCssVar(path)})`,
};

const dts = `export type ThemeMode = "light" | "dark";

export declare const primitives: Record<string, unknown>;
export declare const semantic: {
  light: Record<string, string>;
  dark: Record<string, string>;
};
export declare function cssVar(path: string): string;
`;

await mkdir(join(dist, "themes"), { recursive: true });
await writeFile(join(dist, "tokens.css"), `${baseCss}\n`);
await writeFile(join(dist, "themes/light.css"), lightCss);
await writeFile(join(dist, "themes/dark.css"), darkCss);
await writeFile(
  join(dist, "index.js"),
  `export const primitives = ${JSON.stringify(jsTokens.primitives, null, 2)};\n` +
    `export const semantic = ${JSON.stringify(jsTokens.semantic, null, 2)};\n` +
    `export function cssVar(path) {\n` +
    `  return \`var(--nda-\${path.replace(/\\./g, "-")})\`;\n` +
    `}\n`,
);
await writeFile(join(dist, "index.d.ts"), dts);

console.log("Built @nda/tokens → dist/");
