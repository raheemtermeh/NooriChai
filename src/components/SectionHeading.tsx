import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  action?: ReactNode;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  action,
  tone = "light",
}: Props) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div
      className={`mb-10 flex flex-col gap-3 ${
        centered ? "mx-auto max-w-2xl items-center text-center" : ""
      } ${action && !centered ? "md:flex-row md:items-end md:justify-between" : ""}`}
    >
      <div className={centered ? "" : "max-w-2xl"}>
        {eyebrow ? (
          <p className={`text-sm ${dark ? "text-tea-gold" : "text-tea-gold"}`}>
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={`mt-2 text-3xl md:text-4xl ${
            dark ? "text-tea-cream" : "text-tea-red"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-3 text-sm leading-8 md:text-base ${
              dark ? "text-tea-cream/80" : "text-tea-muted"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
