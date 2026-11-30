// The portfolio logo: two offset Ms (Md + Moinuddin) beside the name in Latin and Bengali script.
// The fonts come from the root layout (--font-sora, --font-anek-bangla). Static, outlined copies of
// the same artwork live in public/brand/ for use outside the site.

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="11 11 54 44" fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M30 50V14l16 21 16-21v36" className="stroke-accent-text dark:stroke-accent" />
      <path d="M14 50V14l16 21 16-21v36" className="stroke-ink dark:stroke-snow" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-1.5">
      <LogoMark className="h-6 w-[30px] shrink-0" />
      <span className="flex flex-col gap-[3px] leading-none">
        <span className="font-[family-name:var(--font-sora)] text-[0.9rem] font-bold tracking-[-0.02em]">
          Md Moinuddin
        </span>
        <span
          lang="bn"
          className="font-[family-name:var(--font-anek-bangla)] text-[0.66rem] font-semibold text-accent-text dark:text-accent"
        >
          মোঃ মঈনউদ্দিন
        </span>
      </span>
    </span>
  );
}
