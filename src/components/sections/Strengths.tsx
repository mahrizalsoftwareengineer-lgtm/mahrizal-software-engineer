import { SectionHeading } from "@/components/SectionHeading";
import { strengths } from "@/content/site";

export function Strengths() {
  return (
    <section className="section-space section-divider">
      <div className="container-page">
        <SectionHeading
          eyebrow="How I create impact"
          title="Impact comes from the right decisions, not from a list of tools."
        />
        <div className="mt-14 grid overflow-hidden rounded-[1.25rem] border border-line md:grid-cols-2">
          {strengths.map((item) => (
            <article
              key={item.title}
              className="border-line bg-surface p-7 transition-colors hover:bg-surface-strong md:p-9 [&:not(:last-child)]:border-b md:[&:nth-child(odd)]:border-r md:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <h3 className="text-xl font-semibold tracking-tight text-fg">{item.title}</h3>
              <p className="prose-muted mt-3">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
