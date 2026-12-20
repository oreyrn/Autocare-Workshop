import type { GalleryCategory, GalleryItem } from '../data/workshop';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'The workshop',
  'Diagnostics & engine',
  'Parts & wear',
];

export function filterGallery(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function countByCategory(items: GalleryItem[], category: GalleryCategory): number {
  return filterGallery(items, category).length;
}

export function stepLightboxIndex(
  currentIndex: number,
  delta: -1 | 1,
  total: number
): number {
  if (total <= 0) return -1;
  return (currentIndex + delta + total) % total;
}
