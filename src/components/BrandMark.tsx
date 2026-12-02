export const BRAND_LOGO_SRC =
  '/assets/aistudio/LADIES___GENTLEWOMEN__11__b0297210.png';

interface BrandMarkProps {
  className?: string;
  variant?: 'full' | 'emblem';
  alt?: string;
}

export function BrandMark({
  className = 'w-full h-full',
  variant = 'full',
  alt = 'Logo Ladies & Gentlewomen',
}: BrandMarkProps) {
  const cropClasses =
    variant === 'emblem'
      ? 'w-full h-full object-contain scale-[2.25] translate-y-[14%] pointer-events-none select-none'
      : 'w-full h-full object-contain scale-[1.48] pointer-events-none select-none';

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt={alt}
      className={`${cropClasses} ${className}`}
      decoding="async"
    />
  );
}
