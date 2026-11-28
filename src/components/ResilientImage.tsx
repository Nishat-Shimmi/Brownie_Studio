import React, { useState } from 'react';
import { Camera, Utensils } from 'lucide-react';
import { PhotoBriefItem } from '../types';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
  caption?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  eager = false,
  caption,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} ${className} flex flex-col items-center justify-center gap-2 rounded bg-[#E8D6B9] dark:bg-[#2A1E1A] border border-[#98734C]/30 p-6 text-center`}
      >
        <Utensils className="h-6 w-6 text-[#4A2922] dark:text-[#E8D6B9]" aria-hidden="true" />
        <span className="font-serif text-sm font-semibold text-[#4A2922] dark:text-[#E8D6B9]">
          Khurma &amp; Co.
        </span>
        <span className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/75 max-w-xs">
          {caption || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${aspectClass} w-full object-cover ${className}`}
    />
  );
};

interface PhotoBriefCardProps {
  item: PhotoBriefItem;
}

export const PhotoBriefCard: React.FC<PhotoBriefCardProps> = ({ item }) => {
  return (
    <div
      className={`${item.aspect} flex flex-col justify-between rounded-md bg-[#E8D6B9]/75 dark:bg-[#241A17] border border-dashed border-[#98734C]/60 p-5 text-left transition-colors`}
    >
      <div className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wide text-[#4A2922] dark:text-[#D9B68C]">
        <span>{item.label}</span>
        <Camera className="h-4 w-4 shrink-0 text-[#98734C]" aria-hidden="true" />
      </div>
      <div className="space-y-2 my-auto py-3">
        <p className="text-xs font-medium text-[#98734C] dark:text-[#C99D6B]">Suggested Photo Brief</p>
        <p className="text-sm leading-relaxed text-[#241A17] dark:text-[#F3ECE1]">{item.brief}</p>
      </div>
      <p className="text-xs text-[#241A17]/75 dark:text-[#F3ECE1]/70 border-t border-[#98734C]/25 pt-2.5">
        Light: {item.lighting}
      </p>
    </div>
  );
};
