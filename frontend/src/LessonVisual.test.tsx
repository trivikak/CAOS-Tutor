// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';
import { lessons } from './course';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test.each(lessons.filter((lesson) => lesson.id === lesson.moduleId).map(({ id }) => id))(
  'Learn displays an activity for %s',
  (id) => {
    render(
      <MemoryRouter initialEntries={[`/learning?topic=${id}`]}>
        <App />
      </MemoryRouter>,
    );
    const activity = screen.getByRole('region');
    const controls = within(activity);
    expect(
      [...controls.queryAllByRole('button'), ...controls.queryAllByRole('slider')].length,
    ).toBeGreaterThan(0);
  },
);

test('switching lesson topics resets the step-through diagram', () => {
  render(
    <MemoryRouter initialEntries={['/learning?topic=control']}>
      <App />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Next step' }));
  expect(screen.getByText('Step 2 of 5.')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /Fetch, decode, and execute/ }));
  expect(screen.getByText('Step 1 of 5.')).toBeTruthy();
});

test('a direct-mapped cache reports hits and evictions', () => {
  render(
    <MemoryRouter initialEntries={['/learning?topic=cache']}>
      <App />
    </MemoryRouter>,
  );
  const readZero = screen.getByRole('button', { name: 'Read 0' });
  fireEvent.click(readZero);
  fireEvent.click(readZero);
  expect(
    screen.getByText(/Hit\. Line 0 already holds block 0.*Cache hits: 1 \/ 2 reads/),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Read 2' }));
  expect(screen.getByText(/Miss\. Block 2 maps to line 0 and evicts block 0/)).toBeTruthy();
});

test('a related subtopic has its own lesson visual', () => {
  render(
    <MemoryRouter initialEntries={['/learning?topic=virtual-translation']}>
      <App />
    </MemoryRouter>,
  );
  const activity = screen.getByRole('region', { name: 'Translate a virtual address' });
  const next = within(activity).getByRole('button', { name: 'Next step' });
  for (let step = 0; step < 3; step++) fireEvent.click(next);
  expect(within(activity).getByText('0x9ABC')).toBeTruthy();
});
