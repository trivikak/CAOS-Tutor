// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';
import { lessons } from './course';
import { followUpQuestions } from './practiceQuestions';
import { readProgress, storageKey } from './storage';

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
});

test.each(lessons)('$title has a distinct follow-up with a valid answer', lesson => {
  const followUp = followUpQuestions[lesson.id];
  expect(followUp.question).not.toBe(lesson.question);
  expect(followUp.options[followUp.correct]).toBeTruthy();
});

test('a missed check requires a correct follow-up even after reopening practice', async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  localStorage.setItem(storageKey, JSON.stringify({ solved: ['logic'] }));
  const user = userEvent.setup();
  const openPractice = () => render(<MemoryRouter initialEntries={['/practice?topic=cache']}><App /></MemoryRouter>);
  const answer = async (option: string) => {
    await user.click(screen.getByRole('radio', { name: option }));
    await user.click(screen.getByRole('button', { name: /Check answer/ }));
  };

  const firstVisit = openPractice();
  await answer('5 ns');
  expect(screen.getByRole('status').textContent).toContain('7 ns');
  expect(readProgress().solved).toEqual(['logic']);
  await user.click(screen.getByRole('button', { name: /Try a new question/ }));
  expect(screen.getByRole('heading', { name: followUpQuestions.cache.question })).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>('button', { name: /Check answer/ }).disabled).toBe(true);

  firstVisit.unmount();
  openPractice();
  expect(screen.getByRole('heading', { name: followUpQuestions.cache.question })).toBeTruthy();
  await answer('6 ns');
  expect(screen.getByRole('status').textContent).toContain(followUpQuestions.cache.hint);
  expect(screen.getByRole('status').textContent).not.toContain(followUpQuestions.cache.explanation);
  expect(readProgress().solved).toEqual(['logic']);

  await user.click(screen.getByRole('button', { name: 'Retry with a hint' }));
  await answer('8 ns');
  expect(screen.getByRole('status').textContent).toContain(followUpQuestions.cache.explanation);
  expect(readProgress().solved).toEqual(['logic', 'cache']);
  expect(readProgress().pendingPractice).toEqual([]);
});
