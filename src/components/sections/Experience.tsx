import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/content/site";

export function Experience() {
  return (
    <section id="experience" className="section-space section-divider">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Recent roles and ownership scope."
          description="A short timeline recruiters can map to seniority, stack, and impact."
        />

        <ol className="relative mt-14 space-y-6 md:ml-3 md:border-l md:border-line md:pl-10">
          {experience.map((item, index) => (
            <li key={`${item.company}-${item.period}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[2.85rem] top-8 hidden h-3 w-3 rounded-full border-2 border-bg md:block ${
                  index === 0 ? "bg-accent shadow-[0_0_14px_var(--accent)]" : "bg-line-strong"
                }`}
              />
              <article className="card grid gap-6 p-6 md:grid-cols-[240px_1fr] md:p-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-fg">
                    {item.period}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-fg">
                    {item.company}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.role}</p>
                </div>
                <div>
                  <p className="text-base leading-relaxed text-fg md:text-lg">{item.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="prose-muted flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
