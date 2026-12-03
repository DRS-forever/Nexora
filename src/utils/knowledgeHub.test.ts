import test from 'node:test';
import assert from 'node:assert/strict';
import { filterKnowledgeArticles, KNOWLEDGE_HUB_ARTICLES } from './knowledgeHub';

test('filterKnowledgeArticles matches query across title and takeaway', () => {
  const privacyMatches = filterKnowledgeArticles(KNOWLEDGE_HUB_ARTICLES, 'privacy', 'All');
  assert.ok(privacyMatches.some((item) => item.id === 'hub-on-device-privacy'));

  const none = filterKnowledgeArticles(KNOWLEDGE_HUB_ARTICLES, 'nonexistentxyz', 'All');
  assert.equal(none.length, 0);
});

test('filterKnowledgeArticles filters cleanly by category', () => {
  const safetyItems = filterKnowledgeArticles(KNOWLEDGE_HUB_ARTICLES, '', 'Safety & Ethics');
  assert.ok(safetyItems.length >= 2);
  for (const item of safetyItems) {
    assert.equal(item.category, 'Safety & Ethics');
  }
});
