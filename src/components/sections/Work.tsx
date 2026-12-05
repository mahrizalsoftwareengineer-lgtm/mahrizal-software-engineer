import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { getPublicCases } from "@/content/cases";

export function Work() {
  const cases = getPublicCases();

  return (
    <section id="work" className="section-space section-divider">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected work"
          title="Case studies that show role, decisions, and impact."
          aside={
            <p className="prose-muted max-w-xs text-sm md:text-right">
              Focused on live systems and delivery ownership — with evidence recruiters can scan quickly.
            </p>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {cases.map((item, index) => (
            <Link
              key={item.slug}
              href={`/work/${item.slug}`}
              className="card card-hover card-glow group flex flex-col p-6 md:p-8"
            >
              {item.image ? (
                <div className="relative -mx-2 -mt-2 mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-line md:-mx-4 md:-mt-4">
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 560px"
                  />
                </div>
              ) : null}

              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm text-muted">
                  {String(index + 1).padStart(2, "0")} / {item.year}
                </span>
                <span className="tag tag-accent">
                  {item.status === "Live" ? (
                    <span className="status-dot mr-1.5 !h-1.5 !w-1.5" aria-hidden="true" />
                  ) : null}
                  {item.status}
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-fg md:text-[1.7rem] md:leading-tight">
                {item.title}
              </h3>
              <p className="prose-muted mt-3">{item.subtitle}</p>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-fg">
                  Read case
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
