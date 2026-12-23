import { forwardRef, useId } from 'react';

/**
 * Geometric line-art logomarks. Built as stroke paths (not fills) so they can be
 * animated with a stroke-dashoffset "draw-in" effect via GSAP/Framer Motion.
 */
const MARKS = {
  aequitas: (
    <>
      <path d="M20 3L35 11V29L20 37L5 29V11L20 3Z" />
      <path d="M20 3V37" opacity="0.5" />
      <circle cx="20" cy="20" r="3.2" fill="currentColor" stroke="none" />
      <circle cx="20" cy="3" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="35" cy="11" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="35" cy="29" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="20" cy="37" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="5" cy="29" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="5" cy="11" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  utiliq: (
    <>
      <circle cx="20" cy="20" r="16" opacity="0.4" />
      <path d="M20 8C24 13 24 27 20 32" />
      <path d="M8.5 14.5C15 16 25 16 31.5 14.5" />
      <path d="M8.5 25.5C15 24 25 24 31.5 25.5" />
      <circle cx="20" cy="20" r="4.5" fill="currentColor" stroke="none" />
    </>
  ),
  alita: (
    <>
      <path d="M14 20C14 14.5 18 11 22.5 11C29 11 29 20 22.5 20C16 20 16 29 22.5 29C27 29 30 25.5 30 20" />
      <path d="M17 16.5L20.5 20L27 12" opacity="0.55" />
    </>
  ),
  beacon: (
    <>
      <path d="M11 5c0 8 18 8 18 15S11 27 11 35M29 5c0 8-18 8-18 15s18 7 18 15" />
      <path d="M13 10h14M13 30h14" />
    </>
  ),
  lisa: (
    <>
      <path d="M20 6V33" />
      <path d="M9 12H31" />
      <path d="M4 12L9 22C9 22 12 25 14.5 22L9 12Z" />
      <path d="M36 12L31 22C31 22 28 25 25.5 22L31 12Z" />
      <path d="M13 33H27" />
    </>
  ),
};

const PRODUCT_LOGO_ASSETS = {
  utiliq: '/images/products/utiliq-logo.svg',
  alita: '/images/products/alita-logo.svg',
  lisa: '/images/products/lisa-logo.svg',
};

const LogoMark = forwardRef(({ variant = 'aequitas', size = 24, className = '', strokeWidth = 1.6, ...props }, ref) => {
  const rawId = useId();
  const gradientId = `aequitas-red-mark-${rawId.replace(/:/g, '')}`;

  if (variant === 'aequitas') {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 1024 1024"
        className={`brand-logo-mark ${className}`.trim()}
        aria-hidden="true"
        {...props}
      >
        <defs>
          <linearGradient id={gradientId} x1="164" y1="922" x2="840" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="oklch(0.54 0.22 27)" />
            <stop offset="0.52" stopColor="oklch(0.62 0.235 27)" />
            <stop offset="1" stopColor="oklch(0.68 0.25 27)" />
          </linearGradient>
        </defs>
        <path
          d="M36 926L486 88L573 244L210 926H36Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M269 926L303 926L650 246C700 148 762 93 842 93H937L728 491L964 926H771L610 633C573 676 516 658 448 685C390 708 350 772 303 864L269 926Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M573 244L619 244L303 926H269L573 244Z"
          fill="oklch(0.70 0.25 27)"
          opacity="0.96"
        />
      </svg>
    );
  }

  if (PRODUCT_LOGO_ASSETS[variant]) {
    return (
      <img
        ref={ref}
        src={PRODUCT_LOGO_ASSETS[variant]}
        width={size}
        height={size}
        className={`brand-logo-mark ${className}`.trim()}
        alt={`${variant} logo`}
        {...props}
      />
    );
  }

  const mark = MARKS[variant];
  if (!mark) return null;

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {mark}
    </svg>
  );
});

LogoMark.displayName = 'LogoMark';

export default LogoMark;
