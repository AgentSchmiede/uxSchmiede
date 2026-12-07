import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Core-Brand-Build (Submodule) + UXSchmiede-tokens.json → branding.css (Schriften + Tokens).
// UXSchmiede ist nur hell, daher kein dark.css.
const out = mkdtempSync(join(tmpdir(), 'uxschmiede-'));
execFileSync('node', ['../../design-system/scripts/build-brand.mjs', 'tokens.json', out], { stdio: 'inherit' });
const fonts = readFileSync(new URL('./fonts.css', import.meta.url), 'utf8');
const tokens = readFileSync(join(out, 'tokens.css'), 'utf8');
writeFileSync('branding.css', `/* Generiert von build.mjs – nicht von Hand ändern. */\n${fonts}\n${tokens}`);
console.log('\nBuild fertig -> branding.css');
