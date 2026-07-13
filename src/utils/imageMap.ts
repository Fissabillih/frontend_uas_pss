// ── Product Images ─────────────────────────────────────────
import cement from '@/assets/images/products/cement.png';
import wallPaint from '@/assets/images/products/wall-paint.png';
import ceramicFloorTile from '@/assets/images/products/ceramic-floor-tile.png';
import steelBars from '@/assets/images/products/steel-bars.png';
import pvcPipe from '@/assets/images/products/pvc-pipe.png';
import redBrick from '@/assets/images/products/red-brick.png';
import constructionSand from '@/assets/images/products/construction-sand.png';
import crushedStone from '@/assets/images/products/crushed-stone.png';
import timber from '@/assets/images/products/timber.png';
import roofTile from '@/assets/images/products/roof-tile.png';
import handTools from '@/assets/images/products/hand-tools.png';

// ── Hero Images ────────────────────────────────────────────
import storeExterior from '@/assets/images/hero/store-exterior.png';
import storeInterior from '@/assets/images/hero/store-interior.png';
import warehouse from '@/assets/images/hero/warehouse.png';
import houseUnderConstruction from '@/assets/images/hero/house-under-construction.png';
import premiumMaterialDisplay from '@/assets/images/hero/premium-material-display.png';
import premiumShowcase from '@/assets/images/hero/premium-showcase.png';

// ── Product image map by slug keyword ─────────────────────
const productImageMap: Record<string, string> = {
  semen: cement,
  cement: cement,
  cat: wallPaint,
  'wall-paint': wallPaint,
  paint: wallPaint,
  mowilex: wallPaint,
  dulux: wallPaint,
  nippon: wallPaint,
  avian: wallPaint,
  keramik: ceramicFloorTile,
  granit: ceramicFloorTile,
  ceramic: ceramicFloorTile,
  besi: steelBars,
  steel: steelBars,
  wiremesh: steelBars,
  hollow: steelBars,
  pipa: pvcPipe,
  pvc: pvcPipe,
  pipe: pvcPipe,
  elbow: pvcPipe,
  bata: redBrick,
  batako: redBrick,
  brick: redBrick,
  pasir: constructionSand,
  sand: constructionSand,
  kerikil: crushedStone,
  koral: crushedStone,
  stone: crushedStone,
  split: crushedStone,
  kayu: timber,
  triplek: timber,
  grc: timber,
  gypsum: timber,
  wood: timber,
  genteng: roofTile,
  atap: roofTile,
  seng: roofTile,
  roof: roofTile,
  alat: handTools,
  tool: handTools,
  meteran: handTools,
  kunci: handTools,
  tangga: handTools,
  paku: handTools,
  listrik: handTools,
  kabel: handTools,
  saklar: handTools,
  pompa: pvcPipe,
  kran: pvcPipe,
  shower: pvcPipe,
  floor: ceramicFloorTile,
  waterproof: cement,
  aquaproof: cement,
};

/**
 * Resolve a product image.
 * Priority: 1) remote imageUrl  2) local slug match  3) empty string (ImagePlaceholder handles it)
 */
export function getProductImage(slug: string, remoteUrl?: string | null): string {
  if (remoteUrl && remoteUrl.startsWith('http')) return remoteUrl;

  const lower = slug.toLowerCase();
  for (const [keyword, img] of Object.entries(productImageMap)) {
    if (lower.includes(keyword)) return img;
  }
  return '';
}

// ── Category image map by slug ─────────────────────────────
const categoryImageMap: Record<string, string> = {
  semen: cement,
  bata: redBrick,
  atap: roofTile,
  cat: wallPaint,
  besi: steelBars,
  keramik: ceramicFloorTile,
  'pipa-pvc': pvcPipe,
  kayu: timber,
  pasir: constructionSand,
  kerikil: crushedStone,
  listrik: handTools,
  alat: handTools,
  'peralatan-air': pvcPipe,
};

/**
 * Return the best matching image for a category card.
 */
export function getCategoryImage(slug: string): string {
  return categoryImageMap[slug.toLowerCase()] ?? '';
}

// ── Hero images list (for carousel / slider) ───────────────
export const heroImages: { src: string; alt: string }[] = [
  { src: storeExterior,           alt: 'TB Mulya Abadi - Tampak Depan Toko' },
  { src: houseUnderConstruction,  alt: 'Rumah Sedang Dibangun' },
  { src: premiumMaterialDisplay,  alt: 'Display Material Premium' },
  { src: storeInterior,           alt: 'Interior Toko TB Mulya Abadi' },
  { src: warehouse,               alt: 'Gudang Material TB Mulya Abadi' },
  { src: premiumShowcase,         alt: 'Showcase Material Berkualitas' },
];

export {
  cement, wallPaint, ceramicFloorTile, steelBars, pvcPipe,
  redBrick, constructionSand, crushedStone, timber, roofTile, handTools,
  storeExterior, storeInterior, warehouse, houseUnderConstruction,
  premiumMaterialDisplay, premiumShowcase,
};
