import { ImageOff } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useState } from 'react';

interface ImagePlaceholderProps {
  src?: string | null;
  alt?: string;
  className?: string;
  placeholderText?: string;
  aspectRatio?: 'square' | 'video' | 'banner' | 'product';
  /** Optional local fallback image used when src fails or is missing */
  fallbackSrc?: string;
}

const aspectStyles = {
  square: 'aspect-square',
  video: 'aspect-video',
  banner: 'aspect-[3/1]',
  product: 'aspect-[4/3]',
};

export function ImagePlaceholder({
  src,
  alt = 'Gambar',
  className,
  placeholderText = 'Foto Produk',
  aspectRatio = 'product',
  fallbackSrc,
}: ImagePlaceholderProps) {
  const [error, setError] = useState(false);

  // Resolve the effective source with fallback chain
  const effectiveSrc = error
    ? (fallbackSrc ?? null)
    : (src || fallbackSrc || null);

  const showPlaceholder = !effectiveSrc;

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-slate-100',
        aspectStyles[aspectRatio],
        className,
      )}
    >
      {showPlaceholder ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300">
          <ImageOff className="w-10 h-10 mb-2" />
          <span className="text-xs text-slate-400">{placeholderText}</span>
        </div>
      ) : (
        <img
          src={effectiveSrc}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setError(true)}
          loading="lazy"
        />
      )}
    </div>
  );
}
