import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE_ID,
  getLanguageDefinition,
  getTranslations,
  NEXORA_LANGUAGES,
  resolveInitialLanguageId,
} from './i18n';

const EXPECTED_ENGLISH_NAMES = [
  'English',
  'Hindi',
  'Odia',
  'Bengali',
  'Tamil',
  'Telugu',
  'Marathi',
  'Gujarati',
  'Kannada',
  'Malayalam',
  'Spanish',
  'French',
  'German',
  'Arabic',
  'Japanese',
];

test('NEXORA_LANGUAGES includes all 15 requested languages', () => {
  assert.equal(NEXORA_LANGUAGES.length, 15);
  const names = NEXORA_LANGUAGES.map((l) => l.englishName);
  for (const expected of EXPECTED_ENGLISH_NAMES) {
    assert.ok(names.includes(expected), `Missing language: ${expected}`);
  }
  assert.equal(getLanguageDefinition('ar').dir, 'rtl');
  assert.equal(getLanguageDefinition('or').nativeName, 'ଓଡ଼ିଆ');
});

test('resolveInitialLanguageId defaults safely and getTranslations returns localized copy', () => {
  assert.equal(resolveInitialLanguageId(null), DEFAULT_LANGUAGE_ID);
  assert.equal(resolveInitialLanguageId('xx'), DEFAULT_LANGUAGE_ID);
  assert.equal(resolveInitialLanguageId('hi'), 'hi');
  assert.equal(resolveInitialLanguageId('ja'), 'ja');
  assert.ok(getTranslations('es').falseTabooTitle.length > 0);
  assert.ok(getTranslations('or').comebackTitle.length > 0);
});
