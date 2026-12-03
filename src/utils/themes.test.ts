import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THEME_ID,
  getThemeDefinition,
  isValidThemeId,
  NEXORA_THEMES,
  resolveInitialThemeId,
} from './themes';

test('NEXORA_THEMES includes all core and newly requested themes', () => {
  const names = NEXORA_THEMES.map((t) => t.name);
  assert.ok(names.includes('Cyber Blue'));
  assert.ok(names.includes('Green Lime'));
  assert.ok(names.includes('Lemon Yellow'));
  assert.ok(names.includes('Rainbow'));
  assert.ok(names.includes('Void Purple'));
  assert.ok(names.includes('Cyber Teal'));
  assert.ok(names.includes('Golden Hour'));
  assert.equal(getThemeDefinition('cyber-blue').badgeText, 'Main');
});

test('resolveInitialThemeId falls back to cyber-blue for invalid values and accepts new themes', () => {
  assert.equal(resolveInitialThemeId(null), DEFAULT_THEME_ID);
  assert.equal(resolveInitialThemeId('unknown-theme'), DEFAULT_THEME_ID);
  assert.equal(resolveInitialThemeId('green-lime'), 'green-lime');
  assert.equal(resolveInitialThemeId('lemon-yellow'), 'lemon-yellow');
  assert.equal(resolveInitialThemeId('rainbow'), 'rainbow');
  assert.equal(resolveInitialThemeId('void-purple'), 'void-purple');
  assert.equal(resolveInitialThemeId('cyber-teal'), 'cyber-teal');
  assert.equal(resolveInitialThemeId('golden-hour'), 'golden-hour');
  assert.equal(isValidThemeId('void-purple'), true);
  assert.equal(isValidThemeId('cyber-teal'), true);
  assert.equal(isValidThemeId('golden-hour'), true);
});
