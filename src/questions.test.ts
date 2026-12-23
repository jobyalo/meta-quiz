import { expect, test } from 'vitest';
import { baseQuestions, getQuestionsWithShuffledOptions, QUIZ_SIZE } from './questions';

test('question ids are unique', () => {
  const ids = baseQuestions.map(q => q.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test.each(baseQuestions)('question $id: every correct answer is one of its options', q => {
  expect(q.correctAnswers.length).toBeGreaterThan(0);
  expect(new Set(q.options).size).toBe(q.options.length);
  q.correctAnswers.forEach(a => expect(q.options).toContain(a));
});

test('each start draws a full quiz', () => {
  expect(getQuestionsWithShuffledOptions()).toHaveLength(QUIZ_SIZE);
});
