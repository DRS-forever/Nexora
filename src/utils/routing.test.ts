import test from 'node:test';
import assert from 'node:assert/strict';
import { getHomeRoute, getNotFoundRoute, isHomePath, normalizeBasePath } from './routing';

test('normalizeBasePath handles root, relative, and subpath bases', () => {
  assert.equal(normalizeBasePath(undefined), '/');
  assert.equal(normalizeBasePath('/'), '/');
  assert.equal(normalizeBasePath('./'), '/');
  assert.equal(normalizeBasePath('/nexora'), '/nexora/');
  assert.equal(normalizeBasePath('nexora/'), '/nexora/');
  assert.equal(normalizeBasePath('/nexora/'), '/nexora/');
});

test('isHomePath matches root paths when hosted at root', () => {
  assert.equal(isHomePath('/', '/'), true);
  assert.equal(isHomePath('/index.html', '/'), true);
  assert.equal(isHomePath('', '/'), true);
  assert.equal(isHomePath('/404', '/'), false);
});

test('isHomePath matches GitHub Pages project subpaths without triggering 404', () => {
  assert.equal(isHomePath('/nexora/', '/nexora/'), true);
  assert.equal(isHomePath('/nexora', '/nexora/'), true);
  assert.equal(isHomePath('/nexora/index.html', '/nexora/'), true);
  assert.equal(isHomePath('/nexora/404', '/nexora/'), false);
  assert.equal(isHomePath('/nexora/unknown', '/nexora/'), false);
});

test('getHomeRoute and getNotFoundRoute preserve the configured base path', () => {
  assert.equal(getHomeRoute('/'), '/');
  assert.equal(getNotFoundRoute('/'), '/404');
  assert.equal(getHomeRoute('/nexora/'), '/nexora/');
  assert.equal(getNotFoundRoute('/nexora/'), '/nexora/404');
  assert.equal(getHomeRoute('./'), './');
  assert.equal(getNotFoundRoute('./'), './404');
});

test('isHomePath supports relative ./ builds at any subpath while still detecting 404', () => {
  assert.equal(isHomePath('/', './'), true);
  assert.equal(isHomePath('/nexora/', './'), true);
  assert.equal(isHomePath('/nexora/index.html', './'), true);
  assert.equal(isHomePath('/404', './'), false);
  assert.equal(isHomePath('/nexora/404', './'), false);
});
