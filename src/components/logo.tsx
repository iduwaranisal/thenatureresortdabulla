import clsx from "clsx";

export function Logo({
  className,
  invert = false,
  compact = false,
}: {
  className?: string;
  invert?: boolean;
  compact?: boolean;
}) {
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <span
        className={clsx(
          "flex shrink-0 items-center justify-center rounded-full border",
          compact ? "h-9 w-9" : "h-11 w-11",
          invert ? "border-cream/25 text-cream" : "border-forest/20 text-forest",
        )}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className={compact ? "h-5 w-5" : "h-6 w-6"}
        >
          <path
            d="M20 3.2C11.4 8.7 6.2 16.4 6.2 24.8v11.9h27.6V24.8C33.8 16.4 28.6 8.7 20 3.2Z"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M20 32.5V14.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
          <path
            d="M20 23.4c-4.7 0-7.3-2.6-7.8-7.3 5-.2 7.6 2.3 7.8 7.3Z"
            fill="currentColor"
            opacity="0.92"
          />
          <path
            d="M20 27.1c0-4.2 2.3-6.7 6.8-7.1.2 4.5-2.1 6.8-6.8 7.1Z"
            fill="currentColor"
            opacity="0.72"
          />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={clsx(
            "font-display leading-none tracking-[-0.02em]",
            compact ? "text-xl" : "text-[1.45rem]",
          )}
        >
          The Nature
        </span>
        <span
          className={clsx(
            "mt-1 font-sans font-semibold uppercase leading-none tracking-[0.28em]",
            compact ? "text-[0.45rem]" : "text-[0.52rem]",
            invert ? "text-cream/55" : "text-ink/50",
          )}
        >
          Resort · Dambulla
        </span>
      </span>
    </span>
  );
}
