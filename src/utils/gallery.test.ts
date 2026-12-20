import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_ITEMS } from '../data/workshop';
import { countByCategory, filterGallery, stepLightboxIndex } from './gallery';

test('filters gallery items accurately across every category', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'All').length, GALLERY_ITEMS.length);
  const workshop = filterGallery(GALLERY_ITEMS, 'The workshop');
  const diag = filterGallery(GALLERY_ITEMS, 'Diagnostics & engine');
  const parts = filterGallery(GALLERY_ITEMS, 'Parts & wear');

  assert.ok(workshop.length > 0);
  assert.ok(diag.length > 0);
  assert.ok(parts.length > 0);
  assert.equal(workshop.length + diag.length + parts.length, GALLERY_ITEMS.length);
  assert.equal(countByCategory(GALLERY_ITEMS, 'The workshop'), workshop.length);
});

test('wraps lightbox index smoothly forward and backward', () => {
  assert.equal(stepLightboxIndex(0, 1, 5), 1);
  assert.equal(stepLightboxIndex(4, 1, 5), 0);
  assert.equal(stepLightboxIndex(0, -1, 5), 4);
  assert.equal(stepLightboxIndex(2, -1, 5), 1);
  assert.equal(stepLightboxIndex(0, 1, 0), -1);
});

test('excludes the misspelled diagnostics stock image from gallery', () => {
  const hasTypo = GALLERY_ITEMS.some((item) => item.src.includes('stock-engine-diagnostis'));
  assert.equal(hasTypo, false);
});
