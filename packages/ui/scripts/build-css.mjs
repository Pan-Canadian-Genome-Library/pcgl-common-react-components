/** Layers are unwrapped so prefixed utilities compete with app CSS by specificity instead of always losing to unlayered CSS. */
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

const unwrapLayers = {
  postcssPlugin: 'pcgl-unwrap-layers',
  OnceExit(css) {
    css.walkAtRules('layer', (rule) => {
      if (rule.nodes) rule.replaceWith(rule.nodes);
      else rule.remove();
    });
  },
};

/** `prefix(pcgl)` misses Tailwind's page-global `--tw-*` @property names and @keyframes, so namespace them too. */
const namespaceGlobals = {
  postcssPlugin: 'pcgl-namespace-globals',
  OnceExit(css) {
    const keyframes = new Set();
    css.walkAtRules('keyframes', (rule) => {
      if (!rule.params.startsWith('pcgl-')) {
        keyframes.add(rule.params);
        rule.params = `pcgl-${rule.params}`;
      }
    });
    const renameKeyframes = (value) =>
      [...keyframes].reduce(
        (result, name) =>
          result.replace(new RegExp(`(^|[\\s,])${name}(?=[\\s,]|$)`, 'g'), `$1pcgl-${name}`),
        value,
      );
    css.walkAtRules('property', (rule) => {
      rule.params = rule.params.replace(/^--tw-/, '--pcgl-tw-');
    });
    css.walkDecls((decl) => {
      decl.prop = decl.prop.replace(/^--tw-/, '--pcgl-tw-');
      decl.value = decl.value.replaceAll('--tw-', '--pcgl-tw-');
      if (/^(animation(-name)?|--pcgl-animate-.*)$/.test(decl.prop)) {
        decl.value = renameKeyframes(decl.value);
      }
    });
  },
};

const entries = [join(src, 'styles.css')];
for (const entry of await readdir(src, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const candidate = join(src, entry.name, 'styles.css');
  try {
    await readFile(candidate);
    entries.push(candidate);
  } catch {
    // component without its own stylesheet
  }
}

const processor = postcss([
  tailwindcss({ base: src, optimize: { minify: true } }),
  unwrapLayers,
  namespaceGlobals,
]);

for (const from of entries) {
  const to = join(dist, relative(src, from));
  const result = await processor.process(await readFile(from, 'utf8'), { from, to });
  await mkdir(dirname(to), { recursive: true });
  await writeFile(to, result.css);
  console.log(
    `${relative(root, to)}  ${(new TextEncoder().encode(result.css).length / 1024).toFixed(1)} KiB`,
  );
}

const tokens = join(src, 'tokens', 'css');
await mkdir(join(dist, 'tokens'), { recursive: true });
for (const file of await readdir(tokens)) {
  if (!file.endsWith('.css')) continue;
  await copyFile(join(tokens, file), join(dist, 'tokens', file));
  console.log(relative(root, join(dist, 'tokens', file)));
}
