import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h-section mt-4">{title}</h2>
        {description ? (
          <p className="prose-muted mt-4 max-w-2xl text-base md:text-lg">{description}</p>
        ) : null}
      </div>
      {aside ? <div className="min-w-0 max-w-full md:shrink-0">{aside}</div> : null}
    </div>
  );
}
