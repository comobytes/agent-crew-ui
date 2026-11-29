import './dom';
import test, { afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { useState } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  Button, CodeBlock, ConfirmButton, DiffStat, FilterPills, FormRow, IconButton, Input, SubTabPanels, SubTabs, UIProvider, cssVariables, highlightYaml, PALETTES,
} from '../src/index';

afterEach(cleanup);

test('a busy button keeps its label and ignores clicks', () => {
  const onClick = mock.fn();
  render(<Button busy onClick={onClick}>save</Button>);
  const button = screen.getByRole('button', { name: 'save' });
  fireEvent.click(button);
  assert.equal(onClick.mock.callCount(), 0);
  assert.equal(button.getAttribute('aria-disabled'), 'true');
});

test('an icon button is named by its label', () => {
  render(<IconButton label="Refresh" icon={<span />} />);
  assert.ok(screen.getByRole('button', { name: 'Refresh' }));
});

test('ConfirmButton confirms on the second click and announces that it is armed', () => {
  const onConfirm = mock.fn();
  render(<ConfirmButton armedLabel="click again to remove" onConfirm={onConfirm}>remove</ConfirmButton>);
  const button = screen.getByRole('button', { name: 'remove' });
  fireEvent.click(button);
  assert.equal(onConfirm.mock.callCount(), 0);
  assert.equal(screen.getByRole('status').textContent, 'click again to remove');
  fireEvent.click(button);
  assert.equal(onConfirm.mock.callCount(), 1);
});

test('ConfirmButton disarms itself', () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  render(<ConfirmButton armedLabel="again" onConfirm={() => undefined}>remove</ConfirmButton>);
  fireEvent.click(screen.getByRole('button', { name: 'remove' }));
  act(() => mock.timers.tick(3000));
  assert.ok(screen.getByRole('button', { name: 'remove' }));
  mock.timers.reset();
});

const Tabs = ({ shortcuts = false }: { shortcuts?: boolean }) => {
  const [active, setActive] = useState('a');
  return (
    <>
      <input aria-label="search" />
      <SubTabs label="Views" idBase="t" active={active} onSelect={setActive} shortcuts={shortcuts} tabs={[{ key: 'a', label: 'one' }, { key: 'b', label: 'two', count: 5 }]} />
      <SubTabPanels idBase="t" active={active} panels={[{ key: 'a', children: 'first' }, { key: 'b', children: 'second' }]} />
    </>
  );
};
const selected = () => screen.getByRole('tab', { selected: true }).textContent;

test('SubTabs: arrows move and select, and only the selected tab is in the Tab order', () => {
  render(<Tabs />);
  fireEvent.keyDown(screen.getByRole('tab', { name: 'one' }), { key: 'ArrowRight' });
  assert.equal(selected(), 'two · 5');
  assert.deepEqual(screen.getAllByRole('tab').map((t) => t.tabIndex), [-1, 0]);
  assert.equal(screen.getByRole('tabpanel').textContent, 'second');
});

test('SubTabs: digit shortcuts are opt-in and stay out of text fields', () => {
  const { unmount } = render(<Tabs />);
  fireEvent.keyDown(document.body, { key: '2' });
  assert.equal(selected(), 'one');
  unmount();
  render(<Tabs shortcuts />);
  fireEvent.keyDown(screen.getByLabelText('search'), { key: '2' });
  assert.equal(selected(), 'one');
  fireEvent.keyDown(document.body, { key: '2' });
  assert.equal(selected(), 'two · 5');
});

test('FilterPills is a radio group, and the active filter clears back to the default', () => {
  const onChange = mock.fn();
  render(<FilterPills label="Filter" value="b" clearTo="a" onChange={onChange} options={[{ value: 'a', label: 'all' }, { value: 'b', label: 'drift', count: 0 }]} />);
  fireEvent.click(screen.getByRole('radio', { name: 'drift 0' }));
  assert.deepEqual(onChange.mock.calls.map((c) => c.arguments[0]), ['a']);
});

test('FormRow labels its control and ties the hint and error to it', () => {
  render(<FormRow label="runtime" hint="a hint" error="line 3: expected a value">{(field) => <Input {...field} />}</FormRow>);
  const input = screen.getByLabelText('runtime');
  assert.equal(input.getAttribute('aria-invalid'), 'true');
  assert.equal(input.getAttribute('aria-describedby')!.split(' ').map((id) => document.getElementById(id)!.textContent).join('|'), 'a hint|line 3: expected a value');
});

test('DiffStat says in words what the signs mean', () => {
  const { container } = render(<DiffStat added={1204} removed={38} files={1} />);
  assert.match(container.textContent!, /1,204 lines added, 38 removed · 1 file$/);
});

test('CodeBlock keeps line numbers out of the copied text and names the marked line', () => {
  render(<CodeBlock label="config" language="yaml" highlight={2} code={'commands:\n  lint: npm run lint'} />);
  assert.equal(screen.getByRole('region', { name: 'config' }).textContent, 'commands:\nHighlighted:   lint: npm run lint\n');
});

test('highlightYaml keeps every character', () => {
  for (const line of ['commands:', '  build: npm run build', '- name: x', '# comment', '', 'url: http://x']) {
    assert.equal(highlightYaml(line).map((t) => t.text).join(''), line);
  }
});

test('UIProvider publishes the theme of its mode as CSS variables', () => {
  render(<UIProvider mode="light">x</UIProvider>);
  assert.equal(document.documentElement.style.getPropertyValue('--ac-primary'), PALETTES.light.primary);
  assert.equal(document.documentElement.dataset.theme, 'light');
  assert.equal(cssVariables(PALETTES.dark, 0)['--ac-radius-card'], '2px');
});
