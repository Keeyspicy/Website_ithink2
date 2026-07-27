interface LogoProps {
  className?: string;
}

/**
 * Aurum wordmark — a minimal gold monogram + type lockup.
 */
export default function Logo({ className }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <span
        aria-hidden
        className="grid h-8 w-8 place-items-center rounded-lg"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,217,139,0.9), rgba(201,162,75,0.9))",
          boxShadow: "0 0 18px -4px rgba(231,193,115,0.55)",
        }}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3 4 20h4l1.6-3.6h4.8L16 20h4L12 3Zm-1.3 9.8L12 9l1.3 3.8h-2.6Z"
            fill="#120E04"
          />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight text-[color:var(--ink)]">
        Aurum<span className="gold-text">.</span>
      </span>
    </span>
  );
}
