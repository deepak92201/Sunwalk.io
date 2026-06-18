type IconProps = {
  className?: string;
};

export function PackageIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M21 8.5 12 4 3 8.5 12 13l9-4.5Z" strokeLinejoin="round" />
      <path d="M3 8.5V16l9 4.5 9-4.5V8.5" strokeLinejoin="round" />
      <path d="M12 13v7.5" />
    </svg>
  );
}

export function PlugIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M9 3v5M15 3v5" strokeLinecap="round" />
      <path d="M6 8h12v4a6 6 0 0 1-12 0V8Z" strokeLinejoin="round" />
      <path d="M12 18v3" strokeLinecap="round" />
    </svg>
  );
}

export function SofaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M5 12V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 12h18v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4Z" strokeLinejoin="round" />
      <path d="M4 17v2M20 17v2" strokeLinecap="round" />
    </svg>
  );
}

export function FactoryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path
        d="M3 21V11l5 3.5V11l5 3.5V11l5 3.5V21H3Z"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M7 21v-4M12 21v-4M17 21v-4" strokeLinecap="round" />
      <path d="M18 8V4h2v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldCheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path
        d="M11 3H4v7l10 10 7-7L11 3Z"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="8" cy="7" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BoxArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M3 7h11M14 7l-3-3M14 7l-3 3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 17a6 6 0 0 0-6-6H9v9h12v-3Z" strokeLinejoin="round" />
    </svg>
  );
}

export function HeadsetIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth={1.6}>
      <path d="M4 13a8 8 0 1 1 16 0v4" strokeLinecap="round" />
      <rect x="3" y="13" width="4" height="6" rx="1.4" />
      <rect x="17" y="13" width="4" height="6" rx="1.4" />
      <path d="M19 19v1a3 3 0 0 1-3 3h-2" strokeLinecap="round" />
    </svg>
  );
}

export function PlaneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} stroke="none">
      <path d="M21 12.5 13.5 9 12 2.5 10.5 3l1 6.5L3 13l.5 1.5 8-1.5-1 5 1.7 1 2.3-5.5 6.5-1Z" />
    </svg>
  );
}
