import Image from 'next/image';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/cn';

/**
 * Renders the Sunny Software wordmark cleanly without extra container chrome:
 * dark-ink + sky-blue dot on light surfaces, white + sky-blue dot on dark surfaces.
 */
export function SunnyLogo({
  surface = 'light',
  width = 120,
  height = 40,
  priority = false,
  className,
}) {
  return (
    <Image
      src={siteConfig.logo}
      alt={siteConfig.name}
      width={width}
      height={height}
      quality={95}
      priority={priority}
      className={cn(
        'object-contain select-none',
        surface === 'light' && 'invert-[0.88] hue-rotate-180 saturate-125',
        className,
      )}
    />
  );
}
