// Re-exports from imageMap for backward compatibility.
// All new code should import from @/utils/imageMap directly.
export { getProductImage as _getProductImageBySlug } from '@/utils/imageMap';

import { getProductImage } from '@/utils/imageMap';
import type { Product } from '@/types';

/**
 * Resolve product image: remote URL → local slug match → empty string
 */
export function getProductImageFromProduct(product: Product): string {
  return getProductImage(product.slug, product.imageUrl);
}

// Named alias kept for any legacy imports
export { getProductImage };
