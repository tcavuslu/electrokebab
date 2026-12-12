import type { ReactNode } from "react";

/** Infinite horizontal ticker. Content is duplicated for a seamless loop. */
export function Marquee({
  items,
  className = "",
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  const row = (
    <div className="marquee__row" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className="marquee__item">
          {t}
          <Star />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`}>
      <span className="sr-only">{items.join(", ")}</span>
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}

/** Eight-point Anatolian star used as a separator. */
export function Star({ className = "star" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 0l2.6 5.7L20.5 3.5l-2.2 5.9L24 12l-5.7 2.6 2.2 5.9-5.9-2.2L12 24l-2.6-5.7-5.9 2.2 2.2-5.9L0 12l5.7-2.6L3.5 3.5l5.9 2.2z"
      />
    </svg>
  );
}

/** Spinning round sticker with text on a circle. */
export function Sticker({ text, children, className = "" }: { text: string; children?: ReactNode; className?: string }) {
  const id = `circle-${text.replace(/\W+/g, "").toLowerCase()}`;
  return (
    <div className={`sticker ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="sticker__ring">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} startOffset="0">
            {`${text} • ${text} • `}
          </textPath>
        </text>
      </svg>
      <div className="sticker__core">{children}</div>
    </div>
  );
}

/** Text link with the rolling double-label hover from the reference site. */
export function RollLink({
  href,
  children,
  className = "",
  external = false,
}: {
  href: string;
  children: string;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={`roll ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="roll__inner">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="label">
      <Star className="star star--sm" />
      {children}
    </p>
  );
}
