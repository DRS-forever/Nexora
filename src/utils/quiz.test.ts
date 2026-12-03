import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_QUIZ_QUESTIONS,
  calculateQuizSummary,
  evaluateAnswer,
  getMasteryTier,
} from './quiz';

test('evaluateAnswer validates correct and out-of-bounds indices', () => {
  const first = AI_QUIZ_QUESTIONS[0];
  assert.equal(evaluateAnswer(first, first.correctIndex), true);
  assert.equal(evaluateAnswer(first, (first.correctIndex + 1) % first.options.length), false);
  assert.equal(evaluateAnswer(first, -1), false);
  assert.equal(evaluateAnswer(first, 99), false);
});

test('calculateQuizSummary scores full and partial completions accurately', () => {
  const allCorrect: Record<string, number> = {};
  for (const q of AI_QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }

  const perfect = calculateQuizSummary(AI_QUIZ_QUESTIONS, allCorrect);
  assert.equal(perfect.totalQuestions, AI_QUIZ_QUESTIONS.length);
  assert.equal(perfect.correctCount, AI_QUIZ_QUESTIONS.length);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.tierLabel, 'AI Literacy Champion');

  const halfAnswers: Record<string, number> = {};
  AI_QUIZ_QUESTIONS.forEach((q, idx) => {
    halfAnswers[q.id] = idx < 5 ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
  });
  const mid = calculateQuizSummary(AI_QUIZ_QUESTIONS, halfAnswers);
  assert.equal(mid.correctCount, 5);
  assert.equal(mid.percentage, 63);
  assert.equal(mid.tierLabel, 'Informed Explorer');
});

test('getMasteryTier maps percentages to expected tiers', () => {
  assert.equal(getMasteryTier(90).label, 'AI Literacy Champion');
  assert.equal(getMasteryTier(65).label, 'Informed Explorer');
  assert.equal(getMasteryTier(40).label, 'Curious Beginner');
});
