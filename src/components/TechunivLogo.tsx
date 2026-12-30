export function TechunivLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0F172A" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#1E293B"
        strokeWidth="1.5"
      />
      {/* Stylized T top bar */}
      <path
        d="M16 19H48"
        stroke="#38BDF8"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* T stem + U architectural curve */}
      <path
        d="M32 19V37C32 42.5228 36.4772 47 42 47C47.5228 47 50 43.2 50 38V31"
        stroke="#F8FAFC"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Left accent node */}
      <path
        d="M16 31V37C16 42.5228 20.4772 47 26 47"
        stroke="#0284C7"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
