// Runs axe on the built gallery in a real browser, in both themes, with the overlays open too.
// First time: `npx playwright install chromium`.
import { createServer } from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const root = join(import.meta.dirname, '../gallery/dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  try {
    const file = join(root, path === '/' ? 'index.html' : path);
    const body = readFileSync(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);

const shots = process.env.SCREENSHOTS;
if (shots) mkdirSync(shots, { recursive: true });

const browser = await chromium.launch();
let total = 0;
const errors = [];
for (const theme of ['dark', 'light']) {
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(`${theme}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${theme}: ${e.message}`));
  await page.goto(`http://127.0.0.1:${server.address().port}/?theme=${theme}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  const audit = async (state) => {
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    total += violations.length;
    console.log(`${theme} · ${state}: ${violations.length} violations`);
    for (const v of violations) {
      console.log(`  ${v.id} (${v.impact}): ${v.help}`);
      for (const n of v.nodes.slice(0, 6)) console.log(`    ${n.html.slice(0, 140)}\n      ${n.any.map((a) => a.message).join(' ').slice(0, 220)}`);
    }
  };

  await audit('page');
  if (shots) await page.screenshot({ path: join(shots, `${theme}.png`), fullPage: true });

  const fail = (message) => { total += 1; console.log(`${theme} · FAIL: ${message}`); };
  const expectFocus = async (locator, state) => {
    if (!(await locator.evaluate((el) => el === document.activeElement))) fail(`focus did not return to the button after the ${state} closed`);
  };

  for (const [state, trigger] of [['modal', 'add a plugin…'], ['danger modal', 'remove worktrees…']]) {
    await page.getByRole('button', { name: trigger }).click();
    await page.getByRole('dialog').waitFor();
    await page.waitForTimeout(400);
    await audit(state);
    if (shots) await page.screenshot({ path: join(shots, `${theme}-${state.replace(' ', '-')}.png`) });
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });
    await page.waitForTimeout(300);
    await expectFocus(page.getByRole('button', { name: trigger }), state);
  }

  await page.getByRole('button', { name: 'success toast' }).click();
  await page.getByRole('button', { name: 'error toast' }).click();
  await page.waitForTimeout(500);
  await audit('toasts');
  // The menu, by keyboard: it opens, and Escape gives focus back to its button.
  const more = page.getByRole('button', { name: 'Actions for agent-crew' });
  await more.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('menu').waitFor();
  await page.waitForTimeout(400);
  if (shots) await page.screenshot({ path: join(shots, `${theme}-menu.png`) });
  await audit('menu');
  await page.keyboard.press('Escape');
  await page.getByRole('menu').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => fail('Escape did not close the menu'));
  await page.waitForTimeout(300);
  await expectFocus(more, 'menu');

  await page.setViewportSize({ width: 375, height: 800 });
  await page.waitForTimeout(300);
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  if (width > 375) fail(`the page is ${width}px wide on a 375px screen`);
  await context.close();
}
await browser.close();
server.close();
if (errors.length) console.log(`\nBrowser console:\n${[...new Set(errors)].join('\n')}`);
process.exit(total ? 1 : 0);
