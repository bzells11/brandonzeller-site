import type { CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";
import { InView } from "./InView";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-8 ${className}`}>{children}</div>;
}

// Small tracked caps, the magazine "kicker" above a headline.
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-sans text-kicker font-semibold uppercase ${className}`}>{children}</p>;
}

// Page number + section name across the top of each spread, like a printed running head.
export function RunningHead({ page, label, id, read }: { page: string; label: string; id: string; read?: string }) {
  return (
    <div className="relative flex items-baseline justify-between gap-4 pt-2.5 font-sans text-kicker font-semibold uppercase">
      <span aria-hidden="true" className="draw-rule absolute inset-x-0 top-0 h-[3px] bg-ink" />
      <h2 id={id} className="font-sans font-semibold tracking-[inherit]">
        <span className="mr-3 tabular-nums">p.{page}</span>
        {label}
      </h2>
      <span className="text-muted">
        {read && <span>{read}</span>}
        <span className="hidden sm:inline">
          {read && " · "}
          {site.name} · No. {site.issue.number}
        </span>
      </span>
    </div>
  );
}

export function Section({
  id,
  page,
  label,
  read,
  className = "",
  children,
}: {
  id: string;
  page: string;
  label: string;
  read?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <InView as="section" id={id} aria-labelledby={`${id}-head`} className={`py-16 sm:py-24 ${className}`}>
      <Container>
        <RunningHead page={page} label={label} id={`${id}-head`} read={read} />
        <div className="mt-10 sm:mt-14">{children}</div>
      </Container>
    </InView>
  );
}

// Big headline that slides up from behind its baseline when its section scrolls in.
export function MaskTitle({
  as: Tag = "h3",
  className = "",
  delay = 0,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <Tag className={`mask ${className}`}>
      <span style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</span>
    </Tag>
  );
}

// Inline style helper for staggered reveals: <div className="reveal" style={delay(120)}>
export function delay(ms: number) {
  return { "--d": `${ms}ms` } as CSSProperties;
}

// Estimated reading time for a section, like a magazine's "4 min read".
export function readTime(...texts: string[]) {
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  const seconds = Math.max(10, Math.round(((words / 230) * 60) / 10) * 10);
  return seconds >= 60 ? `${Math.round(seconds / 60)} min read` : `${seconds} sec read`;
}

// A printed barcode built from the characters of a string. Decorative.
export function Barcode({ value, className = "" }: { value: string; className?: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const ch of value) {
    const c = ch.charCodeAt(0);
    for (let i = 0; i < 3; i++) {
      const w = ((c >> i) & 1) + 1;
      bars.push({ x, w });
      x += w + (((c >> (i + 3)) & 1) + 1);
    }
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" aria-hidden="true" className={className}>
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y="0" width={b.w} height="40" fill="currentColor" />
      ))}
    </svg>
  );
}

export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// Thin line icons for the contact strip.
const lineIcons = {
  email: "M4 5h16a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 5ZM3 6.5l9 7 9-7",
  github: "m8 7-5 5 5 5M16 7l5 5-5 5",
};

export function LineIcon({ name, className = "size-5" }: { name: keyof typeof lineIcons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d={lineIcons[name]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const buttonBase =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 font-sans text-sm font-semibold transition duration-500 ease-easy";

export const buttonStyles = {
  primary: `${buttonBase} border border-ink bg-ink text-paper hover:bg-marker hover:text-on-marker`,
  secondary: `${buttonBase} border border-ink text-ink hover:bg-marker hover:text-on-marker`,
};
