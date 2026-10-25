import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.04-17.48A11.3 11.3 0 0 0 12.04.7C5.77.7.67 5.8.67 12.06c0 2 .52 3.96 1.52 5.68L.57 23.65l6.04-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M12 19V5M6 11l6-6 6 6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4 8h16M4 16h16" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2.5l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6L2.6 9.3l6.8-.5L12 2.5Z" />
    </svg>
  );
}

/** Isotipo de NNeatreros (foto de perfil de Instagram, vectorizada). */
export function LogoIcon(props: IconProps) {
  return (
    <svg
      viewBox="170 85 322 468"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <g transform="translate(0,657) scale(0.1,-0.1)">
        <path d="M3801 5652 l-74 -15 6 -416 c8 -493 25 -744 78 -1136 36 -269 100 -569 158 -740 16 -49 28 -91 27 -93 -8 -7 -103 110 -162 199 -141 215 -442 788 -615 1172 -50 112 -34 107 -174 56 -67 -24 -85 -35 -81 -48 2 -9 7 -151 11 -316 3 -165 8 -316 11 -335 5 -34 5 -34 -11 -15 -101 123 -377 820 -460 1163 -22 92 -30 112 -44 108 -9 -3 -42 -12 -73 -21 -73 -21 -72 -19 -53 -118 93 -469 305 -987 591 -1443 l63 -101 11 -338 c6 -186 8 -340 5 -343 -8 -9 -189 52 -340 113 -294 119 -583 279 -765 424 l-65 51 -58 -62 c-68 -72 -67 -54 -10 -278 194 -767 667 -1480 1293 -1953 88 -67 84 -66 173 -25 l70 32 -7 136 c-13 270 -38 771 -50 1020 -8 140 -12 257 -10 259 2 2 77 -10 166 -28 166 -32 352 -60 400 -61 21 0 40 16 92 79 36 43 66 81 66 82 0 2 -80 85 -178 184 -193 197 -331 362 -489 583 -118 165 -107 123 -123 482 -6 129 -13 273 -15 320 l-6 85 59 -140 c201 -480 530 -1010 829 -1333 l48 -52 84 40 c47 23 87 42 89 45 2 2 -25 93 -61 202 -204 622 -321 1528 -305 2364 4 203 2 229 -11 228 -9 -1 -49 -8 -90 -17z m-467 -2561 c59 -73 150 -182 204 -243 53 -60 98 -113 100 -118 4 -11 -4 -10 -211 31 -218 44 -194 18 -201 216 -4 92 -8 187 -11 211 -3 24 -1 42 3 40 5 -2 57 -63 116 -137z m-1179 -83 c194 -117 474 -237 758 -324 l117 -36 0 -106 c0 -59 3 -165 5 -237 12 -301 25 -717 25 -794 l0 -83 -42 31 c-367 267 -741 838 -1017 1551 -50 128 -50 126 -3 95 20 -14 91 -57 157 -97z" />
        <path d="M4290 2646 c-374 -105 -430 -612 -85 -782 259 -128 556 23 605 309 51 290 -237 552 -520 473z m201 -229 c225 -119 56 -474 -176 -368 -201 91 -140 391 80 391 35 0 66 -8 96 -23z" />
      </g>
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}
