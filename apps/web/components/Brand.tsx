import Link from "next/link";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path
          d="M29 11H19c-4.8 0-7.5 2.7-7.5 6.4 0 3.2 2.3 5.1 6.3 5.1h4.4c4 0 6.3 1.9 6.3 5.1 0 3.7-2.7 6.4-7.5 6.4H11"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="11" r="2" fill="currentColor" />
        <circle cx="11" cy="34" r="2" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Scribbly home">
      <BrandMark />
      <span className="brand-wordmark">
        Scribbly<span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
