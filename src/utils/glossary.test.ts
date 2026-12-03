import test from 'node:test';
import assert from 'node:assert/strict';
import { AI_GLOSSARY_TERMS, filterGlossaryTerms } from './glossary';

test('filterGlossaryTerms filters by search query across term and analogy', () => {
  const neuralMatches = filterGlossaryTerms(AI_GLOSSARY_TERMS, 'neural', 'All');
  assert.ok(neuralMatches.some((t) => t.id === 'neural-network'));
  assert.ok(neuralMatches.length >= 1);

  const noMatches = filterGlossaryTerms(AI_GLOSSARY_TERMS, 'zzzznotarealterm', 'All');
  assert.equal(noMatches.length, 0);
});

test('filterGlossaryTerms filters by category and sorts alphabetically', () => {
  const responsibleTerms = filterGlossaryTerms(AI_GLOSSARY_TERMS, '', 'Responsible AI');
  assert.ok(responsibleTerms.length >= 3);
  for (const item of responsibleTerms) {
    assert.equal(item.category, 'Responsible AI');
  }

  for (let i = 1; i < responsibleTerms.length; i += 1) {
    assert.ok(responsibleTerms[i - 1].term.localeCompare(responsibleTerms[i].term) <= 0);
  }
});
