export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
        <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <path
          d="M16 6c-4.5 3-6.5 6.5-6.5 10s2 7 6.5 10c4.5-3 6.5-6.5 6.5-10S20.5 9 16 6Z"
          fill="#c9a27a"
        />
        <path
          d="M16 7.5c-1.6 3-1.6 5.5 0 8.5s1.6 5.5 0 8.5"
          fill="none"
          stroke="#0e0a07"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-xl leading-none tracking-tight">
        Brew <span className="italic text-brass">District</span>
      </span>
    </span>
  );
}
