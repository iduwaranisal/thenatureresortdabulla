import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "light" | "outline" | "outline-light" | "text";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-500 ease-out-expo disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-cream hover:bg-forest-700 hover:shadow-[0_16px_36px_-18px_rgba(16,45,33,0.7)]",
  light:
    "bg-cream text-forest hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.45)]",
  outline:
    "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-cream",
  "outline-light":
    "border border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-forest",
  text: "text-forest hover:text-moss",
};

const sizes = {
  sm: "px-4 py-2.5 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-7 py-4 text-[0.9rem]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
  icon = true,
  arrow = "right",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
  className?: string;
  external?: boolean;
  icon?: boolean;
  arrow?: "right" | "up-right";
}) {
  const content = (
    <>
      <span>{children}</span>
      {icon &&
        (arrow === "up-right" ? (
          <ArrowUpRight
            size={15}
            strokeWidth={1.8}
            className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        ) : (
          <ArrowRight
            size={15}
            strokeWidth={1.8}
            className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
          />
        ))}
    </>
  );

  const cls = clsx(base, variants[variant], sizes[size], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

export function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <span className={clsx("eyebrow", light && "text-sage", className)}>
      <span
        className={clsx("h-px w-8", light ? "bg-sage/60" : "bg-moss/50")}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  light = false,
  className,
  action,
  titleClassName,
}: {
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
  action?: ReactNode;
  titleClassName?: string;
}) {
  return (
    <div
      className={clsx(
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      <div className={clsx("flex flex-col gap-6 md:gap-8")}>
        <div
          className={clsx(
            "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
            align === "center" && "md:flex-col md:items-center",
          )}
        >
          <div className={clsx(align === "center" && "flex flex-col items-center")}>
            {eyebrow && (
              <Eyebrow light={light} className={align === "center" ? "justify-center" : ""}>
                {eyebrow}
              </Eyebrow>
            )}
            <h2
              className={clsx(
                "mt-5 max-w-3xl text-balance text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em]",
                light ? "text-cream" : "text-forest",
                titleClassName,
              )}
            >
              {title}
            </h2>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {copy && (
          <p
            className={clsx(
              "max-w-xl text-[0.95rem] leading-relaxed",
              align === "center" && "mx-auto",
              light ? "text-cream/65" : "text-ink/60",
            )}
          >
            {copy}
          </p>
        )}
      </div>
    </div>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-1", className)} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className="fill-gold text-gold" strokeWidth={0} />
      ))}
    </span>
  );
}

export function RatingBadge({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={clsx(
          "flex h-12 w-12 items-center justify-center rounded-full font-display text-lg",
          light ? "bg-cream text-forest" : "bg-forest text-cream",
        )}
      >
        9.1
      </span>
      <span className="flex flex-col">
        <Stars />
        <span
          className={clsx(
            "mt-1 text-[0.66rem] font-medium uppercase tracking-[0.18em]",
            light ? "text-cream/70" : "text-ink/55",
          )}
        >
          Wonderful · 77 reviews
        </span>
      </span>
    </div>
  );
}
