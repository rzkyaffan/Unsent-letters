export default function Logo() {
  return (
    <span className="flex items-center gap-2">
      <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 3C18 3 8 13 8 26c0 16 24 35 24 35s24-19 24-35C56 13 46 3 32 3Z" fill="#fff" />
        <rect x="18" y="16" width="28" height="20" rx="3" fill="#3346c4" />
        <path d="m19 18 13 10 13-10" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight">unsent letters</span>
    </span>
  );
}
