// Regenerates _ds_bundle.js, _ds_manifest.json and _adherence.oxlintrc.json
// from the sources. Run after editing anything in components/, slides/,
// ui_kits/, templates/, tokens/ or a *.card.html:  npm install && npm run build
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as Babel from '@babel/standalone';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NS = 'KeyEntertainmentDesignSystem_27049e';
const rel = (p) => relative(ROOT, p).split('\\').join('/');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const walk = (dir) => readdirSync(join(ROOT, dir)).flatMap((f) => {
  const p = posix.join(dir, f);
  return statSync(join(ROOT, p)).isDirectory() ? walk(p) : [p];
});
const hash = (p) => createHash('sha256').update(readFileSync(join(ROOT, p))).digest('hex').slice(0, 12);
const defaultId = (p) => '__ds_default_' + p.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9]/g, '_');

/* ── modules ── */
const componentFiles = walk('components').filter((p) => /\.(jsx|js)$/.test(p) && !p.endsWith('.d.ts'));
const globalFiles = [...walk('slides'), ...walk('ui_kits')].filter((p) => p.endsWith('.jsx'));

const IMPORT_RE = /^import\s+(.+?)\s+from\s+['"](.+?)['"];?\s*$/gm;
function parseModule(path) {
  const src = read(path);
  const deps = [];
  let body = src.replace(IMPORT_RE, (_, what, from) => {
    if (from === 'react') {
      const named = what.match(/\{([^}]+)\}/);
      return named ? `const {${named[1]}} = React;` : '';
    }
    const target = posix.normalize(posix.join(posix.dirname(path), from));
    deps.push(target);
    const named = what.match(/\{([^}]+)\}/);
    if (named) return `const {${named[1]}} = __ds_scope;`;
    return `const ${what.trim()} = __ds_scope.${defaultId(target)};`;
  });
  const names = [];
  let def = null;
  body = body.replace(/^export\s+default\s+([A-Za-z_$][\w$]*)\s*;\s*$/m, (_, n) => { def = n; return ''; });
  body = body.replace(/^export\s+default\s+/m, () => { def = '__default'; return 'const __default = '; });
  body = body.replace(/^export\s+(function|const|let|class)\s+([A-Za-z_$][\w$]*)/gm, (_, kw, n) => { names.push(n); return `${kw} ${n}`; });
  return { path, deps, body, names, def };
}

const modules = Object.fromEntries(componentFiles.map((p) => [p, parseModule(p)]));
const ordered = [];
const visit = (p, seen = new Set()) => {
  if (ordered.includes(p) || !modules[p]) return;
  if (seen.has(p)) throw new Error('import cycle at ' + p);
  seen.add(p);
  modules[p].deps.forEach((d) => visit(d, seen));
  ordered.push(p);
};
componentFiles.sort().forEach((p) => visit(p));

const jsx = (code, path) => Babel.transform(code, {
  filename: path,
  sourceType: 'script',
  presets: [['react', { runtime: 'classic' }]],
  compact: false,
  retainLines: false,
}).code;

const wrap = (path, code) => `// ${path}\ntry { (() => {\n${code}\n})(); } catch (e) { __ds_ns.__errors.push({ path: ${JSON.stringify(path)}, error: String((e && e.message) || e) }); }\n`;

const exposed = [];
const chunks = ordered.map((p) => {
  const m = modules[p];
  const assigns = [...m.names];
  if (m.def) assigns.push(`${defaultId(p)}: ${m.def}`);
  m.names.forEach((n) => { if (p.endsWith('.jsx') && !exposed.some((c) => c.name === n)) exposed.push({ name: n, sourcePath: p }); });
  return wrap(p, `${jsx(m.body, p)}\nObject.assign(__ds_scope, { ${assigns.join(', ')} });`);
});
const globalChunks = globalFiles.map((p) => wrap(p, jsx(read(p), p)));

const sourceHashes = Object.fromEntries([...ordered, ...globalFiles].map((p) => [p, hash(p)]));
const header = { format: 4, namespace: NS, components: exposed, sourceHashes, inlinedExternals: [], unexposedExports: [] };
const bundle = `/* @ds-bundle: ${JSON.stringify(header)} */

(() => {

const __ds_ns = (window.${NS} = window.${NS} || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

${chunks.join('\n')}
${exposed.map((c) => `__ds_ns.${c.name} = __ds_scope.${c.name};`).join('\n')}

${globalChunks.join('\n')}

})();
`;
writeFileSync(join(ROOT, '_ds_bundle.js'), bundle);

/* ── tokens ── */
const tokenFiles = ['tokens/colors.css', 'tokens/typography.css', 'tokens/spacing.css', 'tokens/effects.css'];
const kindOf = (name, value, file) => {
  if (/^--font-(display|body|deck|ui)$/.test(name)) return 'font';
  if (/^--(fw|font|fs|lh|ls|tracking)-/.test(name) || /^--text-(size|lead)/.test(name)) return 'font';
  if (/radius|^--r-/.test(name)) return 'radius';
  if (/shadow/.test(name)) return 'shadow';
  if (/^--(dur|ease)-/.test(name) || /opacity/.test(name)) return 'other';
  if (/#[0-9a-f]{3,8}\b|rgba?\(|gradient\(|^var\(--ke-/i.test(value)) return 'color';
  if (/\d(px|em|rem|%)?$/.test(value) || file.endsWith('spacing.css')) return 'spacing';
  return 'other';
};
const tokens = tokenFiles.flatMap((f) => [...read(f).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)]
  .map(([, name, value]) => ({ name, value: value.trim(), kind: kindOf(name, value.trim(), f), definedIn: f })));

/* ── cards & templates ── */
const attrs = (s) => Object.fromEntries([...s.matchAll(/(\w+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
const cards = walk('.').filter((p) => p.endsWith('.html') && !p.startsWith('templates/') && !p.startsWith('.git/'))
  .map((p) => [p, read(p).match(/<!--\s*@dsCard\s+([^>]*?)-->/)]).filter(([, m]) => m)
  .map(([p, m]) => { const a = attrs(m[1]); return { path: p, group: a.group, viewport: a.viewport, subtitle: a.subtitle, name: a.name }; })
  .sort((a, b) => (a.group + a.path).localeCompare(b.group + b.path));
const templates = readdirSync(join(ROOT, 'templates')).flatMap((dir) => {
  const entry = readdirSync(join(ROOT, 'templates', dir)).find((f) => f.endsWith('.dc.html'));
  if (!entry) return [];
  const m = read(`templates/${dir}/${entry}`).match(/<!--\s*@template\s+([^>]*?)-->/);
  const a = m ? attrs(m[1]) : {};
  const t = { name: a.name, description: a.description, folder: `templates/${dir}`, entryPath: `templates/${dir}/${entry}` };
  if (existsSync(join(ROOT, 'templates', dir, '.thumbnail'))) t.thumbnail = { path: `templates/${dir}/.thumbnail`, kind: 'captured' };
  return [t];
});

const manifest = {
  namespace: NS,
  components: exposed,
  startingPoints: [],
  cards,
  templates,
  hasThumbnailHtml: existsSync(join(ROOT, 'thumbnail.html')),
  globalCssPaths: ['tokens/fonts.css', ...tokenFiles, 'styles.css'],
  tokens,
  themes: [],
  fonts: [],
  brandFonts: [
    { family: 'Nunito Sans', status: 'ok', tokens: ['--font-display'], path: 'tokens/typography.css' },
    { family: 'Manrope', status: 'ok', tokens: ['--font-body'], path: 'tokens/typography.css' },
    { family: 'IBM Plex Sans', status: 'ok', tokens: ['--font-tagline'], path: 'tokens/typography.css' },
  ],
  source: 'spa',
};
writeFileSync(join(ROOT, '_ds_manifest.json'), JSON.stringify(manifest));

/* ── adherence lint config ── */
const propsOf = (c) => {
  const dts = c.sourcePath.replace(/\.jsx$/, '.d.ts');
  if (!existsSync(join(ROOT, dts))) return null;
  const iface = read(dts).match(new RegExp(`interface ${c.name}Props[^{]*\\{([\\s\\S]*?)\\n\\}`));
  return iface ? [...iface[1].matchAll(/^\s+(\w+)\??\s*:/gm)].map((m) => m[1]) : null;
};
const propRules = exposed.flatMap((c) => {
  const props = propsOf(c);
  if (!props) return [];
  const allowed = [...props, 'key', 'ref', 'className', 'style', 'children'];
  return [{
    selector: `JSXOpeningElement[name.name='${c.name}'] > JSXAttribute > JSXIdentifier[name!=/^(?:${allowed.join('|')})$/]`,
    message: `<${c.name}> doesn't accept that prop. Declared props: ${props.join(', ')}.`,
  }];
});
const groups = [...new Set([...ordered, ...globalFiles].map((p) => p.split('/').slice(0, p.startsWith('components/') || p.startsWith('ui_kits/') ? 2 : 1).join('/') + '/**'))].sort();
const adherence = {
  plugins: ['react', 'import'],
  rules: {
    'react/forbid-elements': ['warn', { forbid: [] }],
    'no-restricted-imports': ['warn', { patterns: [{ group: groups, message: "Import design-system components from 'index.js', not component internals." }] }],
    'no-restricted-syntax': ['warn',
      { selector: 'Literal[value=/#[0-9a-fA-F]{3,8}\\b/]', message: 'Raw hex color — use a design-system color token via var().' },
      { selector: 'Literal[value=/\\b\\d+px\\b/]', message: 'Raw px value — use a design-system spacing token via var().' },
      { selector: "Literal[value=/font-family\\s*:\\s*(?!['\\\"]?(?:Nunito Sans|Manrope|IBM Plex Sans))/i]", message: 'Font not provided by the design system. Available: Nunito Sans, Manrope, IBM Plex Sans.' },
      ...propRules],
  },
  overrides: [{ files: ['**/index.js'], rules: { 'no-restricted-imports': 'off' } }],
  'x-omelette': {
    components: Object.fromEntries(exposed.map((c) => [c.name, { replaces: [] }]).sort()),
    tokens: tokens.map((t) => t.name).sort(),
    tokenKinds: Object.fromEntries(tokens.map((t) => [t.name, t.kind])),
    fontFamilies: ['IBM Plex Sans', 'Manrope', 'Nunito Sans'],
  },
};
writeFileSync(join(ROOT, '_adherence.oxlintrc.json'), JSON.stringify(adherence, null, 2) + '\n');

console.log(`bundle: ${exposed.length} components, ${globalFiles.length} global modules · manifest: ${cards.length} cards, ${templates.length} templates, ${tokens.length} tokens`);
