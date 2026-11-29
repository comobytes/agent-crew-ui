// Packs the library, installs the tarball in an empty folder, then imports every component and renders a page there.
// Catches anything that only works inside this repository.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'ac-ui-smoke-'));
const run = (cwd, cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' });

const tarball = path.join(work, run(root, 'npm', 'pack', '--silent', '--pack-destination', work).trim().split('\n').pop());
const { peerDependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const host = path.join(work, 'host');
fs.mkdirSync(host);
fs.writeFileSync(path.join(host, 'package.json'), '{ "private": true }');
run(host, 'npm', 'install', '--silent', tarball, ...Object.entries(peerDependencies).map(([name, range]) => `${name}@${range}`));

const subpaths = fs.readdirSync(path.join(root, 'src/components')).map((f) => f.replace(/\.tsx?$/, ''));
fs.writeFileSync(path.join(host, 'page.mjs'), `
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { Button, PageHeader, UIProvider } from '@comobytes/agent-crew-ui';
import '@comobytes/agent-crew-ui/theme/palettes';
for (const name of ${JSON.stringify(subpaths)}) await import('@comobytes/agent-crew-ui/' + name);
const html = renderToString(h(UIProvider, null, h(PageHeader, { command: 'x', title: 'Smoke' }, h(Button, null, 'go'))));
if (!html.includes('Smoke') || !html.includes('ant-btn')) throw new Error('the page did not render: ' + html);
`);
run(host, 'node', 'page.mjs');
fs.rmSync(work, { recursive: true });
console.log(`OK: the packed library installs, imports ${subpaths.length} subpaths and renders outside this repository`);
