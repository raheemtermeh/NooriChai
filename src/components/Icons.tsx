export function IconLeaf({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 3c-4 5-7 8.5-7 12a7 7 0 0 0 14 0c0-3.5-3-7-7-12Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M12 21V9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconScale({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 7h14" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 7 2.5 14a3.5 3.5 0 1 0 7 0L7 7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M17 7 14.5 14a3.5 3.5 0 1 0 7 0L19 7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function IconTeapot({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M7 10c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5v1.5H7V10Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M6 11.5h12l-.8 6.2a2 2 0 0 1-2 1.8H8.8a2 2 0 0 1-2-1.8L6 11.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M18 12.5c2 .2 3.5 1.2 3.5 2.8S20 18 18 18"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M12 5.5V3.8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconJar({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect
        x="7"
        y="7"
        width="10"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 11h6M9 15h6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconCart({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M3 5h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function IconMenu({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
