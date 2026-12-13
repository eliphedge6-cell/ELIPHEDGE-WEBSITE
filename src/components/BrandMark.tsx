interface BrandMarkProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function BrandMark({ className = 'w-8 h-8', variant = 'dark' }: BrandMarkProps) {
  const bgFill = variant === 'dark' ? '#063D2C' : '#FFFFFF';
  const strokeMain = variant === 'dark' ? '#FFFFFF' : '#063D2C';
  const accentFill = '#C6A769';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill={bgFill} />
      <path
        d="M12 12H27M12 20H23M12 28H27"
        stroke={strokeMain}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M12 12V28"
        stroke={strokeMain}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24 20L29 15V25L24 20Z"
        fill={accentFill}
      />
    </svg>
  );
}
