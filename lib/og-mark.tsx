import { themeColors } from '@/lib/theme-colors';

// The logo's double-M mark for generated share images (dark background). Rendered by satori, so it
// uses plain SVG attributes rather than Tailwind classes.
export function OgMark({ width = 62 }: { width?: number }) {
  return (
    <svg width={width} height={Math.round((width * 44) / 54)} viewBox="11 11 54 44" fill="none" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 50V14l16 21 16-21v36" stroke={themeColors.accent} />
      <path d="M14 50V14l16 21 16-21v36" stroke={themeColors.snow} />
    </svg>
  );
}
