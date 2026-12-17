import { SITE } from "@/lib/site";

export default function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="14" fill="#c4f542" />
        <path
          d="M18 46V18h14a9 9 0 0 1 0 18H18"
          fill="none"
          stroke="#08110e"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="44" r="4" fill="#0b7a66" />
      </svg>
      <span className="logo-text">{SITE.name}</span>
    </span>
  );
}
