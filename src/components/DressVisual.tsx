import { useState } from 'react';
import type { DressItem } from '../data/dresses';

interface DressVisualProps {
  dress: DressItem;
  className?: string;
  hoverZoom?: boolean;
}

export function DressVisual({ dress, className = '', hoverZoom = true }: DressVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-light-surface-container ${className}`}
        role="img"
        aria-label={dress.imageAlt}
      >
        <span className="font-display text-lg text-light-primary mb-1">{dress.name}</span>
        <span className="font-body text-xs text-light-on-surface-variant">{dress.fabric}</span>
      </div>
    );
  }

  return (
    <img
      src={dress.imageUrl}
      alt={dress.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-full h-full object-cover ${
        dress.cropLetterbox ? 'object-center' : 'object-top'
      } ${
        hoverZoom
          ? 'transition-transform duration-300 ease-out group-hover:scale-[1.02]'
          : ''
      } ${className}`}
    />
  );
}
