import type { ReactNode } from "react";

/**
 * Hand-drawn inline SVG line icons, same style as Waytopick
 * (stroke 2, round caps/joins, currentColor). No emoji, no icon
 * library, no trademark logos — WhatsApp/PayPal/UPI stay text.
 * All decorative: meaning is always in the visible text beside them.
 */

/**
 * Wordmark mark: teal rounded square + white tick + orange dot
 * (Waytopick LogoMark geometry, plain tick — no letterform until
 * Hipal confirms the public brand name, Pixel §5.1/§10).
 */
export function LogoMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="brand-mark-square" x="1" y="9" width="35" height="35" rx="12" />
      <path
        className="brand-mark-w"
        d="M10 27 L16.5 34 L29 18"
        fill="none"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="brand-mark-tick"
        d="M29 18 L40 8"
        fill="none"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="brand-mark-dot" cx="41" cy="7" r="3" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg
      className="cta-arrow"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 8h9M8 3l5 5-5 5" />
    </svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2.5 8.5l3.5 3.5 7-8" />
    </svg>
  );
}

export function CrossIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

/** 24px feature-tile icons (proof card + reach cards). */
function TileIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      className="tile-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Collections / grid. */
export function GridIcon() {
  return (
    <TileIcon>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
    </TileIcon>
  );
}

/** Dark mode / moon. */
export function MoonIcon() {
  return (
    <TileIcon>
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
    </TileIcon>
  );
}

/** Email capture / envelope. */
export function MailIcon() {
  return (
    <TileIcon>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </TileIcon>
  );
}

/** Chat bubble — generic, not a WhatsApp logo. */
export function ChatIcon() {
  return (
    <TileIcon>
      <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.5-4.2A8 8 0 1 1 20 11.5z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </TileIcon>
  );
}

/** Phone handset. */
export function PhoneIcon() {
  return (
    <TileIcon>
      <path d="M5.5 4h3l1.5 4.5L7.8 10a12.5 12.5 0 0 0 6.2 6.2l1.5-2.2L20 15.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3.5 6.2 2 2 0 0 1 5.5 4z" />
    </TileIcon>
  );
}

/** Map pin. */
export function PinIcon() {
  return (
    <TileIcon>
      <path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.4" />
    </TileIcon>
  );
}

/** Clock / opening hours. */
export function ClockIcon() {
  return (
    <TileIcon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </TileIcon>
  );
}

/** Microphone — podcast clips bundle. */
export function MicIcon() {
  return (
    <TileIcon>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
    </TileIcon>
  );
}
