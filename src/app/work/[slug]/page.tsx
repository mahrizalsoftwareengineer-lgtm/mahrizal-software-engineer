import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCaseBySlug } from "@/content/cases";
import { site } from "@/content/site";
import { isSafeHttpUrl, safeJsonLd } from "@/lib/security";
import { absoluteUrl } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) return { title: "Case not found", robots: { index: false } };

  const url = absoluteUrl(`/work/${item.slug}`);
  const description = `${item.subtitle} Case study by ${site.fullName} — ${item.tags.join(", ")}.`;

  return {
    title: item.title,
    description,
    keywords: [item.title, ...item.tags, ...item.stack, site.fullName],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: item.title,
      description,
      images: item.image
        ? [
            {
              url: absoluteUrl(item.image),
              alt: item.imageAlt || item.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseBySlug(slug);
  if (!item) notFound();

  const caseLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    description: item.subtitle,
    url: absoluteUrl(`/work/${item.slug}`),
    image: item.image ? absoluteUrl(item.image) : undefined,
    author: {
      "@type": "Person",
      name: site.fullName,
      url: absoluteUrl("/"),
    },
    keywords: [...item.tags, ...item.stack].join(", "),
    inLanguage: "en-US",
  };

  return (
    <article className="pb-24 pt-28 md:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(caseLd) }}
      />
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/" className="transition-colors hover:text-fg">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/#work" className="transition-colors hover:text-fg">
            Selected work
          </Link>
        </nav>

        <header className="mt-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-muted">{item.year}</span>
            <span className="tag tag-accent">{item.status}</span>
          </div>
          <h1 className="display mt-5 text-4xl text-fg md:text-6xl">{item.title}</h1>
          <p className="prose-muted mt-6 max-w-3xl text-lg md:text-xl">{item.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </header>

        {item.image ? (
          <figure className="card mt-12 overflow-hidden p-2">
            <Image
              src={item.image}
              alt={item.imageAlt || item.title}
              width={1600}
              height={900}
              className="h-auto w-full rounded-xl"
              priority
            />
            {item.imageAlt ? (
              <figcaption className="px-3 pb-2 pt-3 text-sm text-muted">
                {item.imageAlt}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        <div className="mt-16 grid gap-12 border-t border-line pt-14 lg:grid-cols-[1fr_300px]">
          <div className="space-y-14">
            <Section title="Context" body={item.context} />
            <Section title="Problem" body={item.problem} />
            <Section title="My role" body={item.role} />
            <ListSection title="What I did" items={item.actions} numbered />
            <ListSection title="Trade-offs" items={item.tradeoffs} />
            <ListSection title="Impact / results" items={item.results} />
          </div>

          <aside className="card h-fit p-6 lg:sticky lg:top-28">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Stack & evidence
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
              {item.links.live ? (
                <EvidenceLink href={item.links.live} label="Live site" />
              ) : null}
              {item.links.demo ? (
                <EvidenceLink href={item.links.demo} label="Demo" />
              ) : null}
              {item.links.github ? (
                <EvidenceLink href={item.links.github} label="GitHub" />
              ) : null}
              {item.image ? (
                <p className="text-muted">Screenshot available on this page.</p>
              ) : (
                <p className="text-muted">
                  Internal system — screenshots available on request (sensitive data).
                </p>
              )}
            </div>
            <Link href="/#contact" className="btn btn-primary btn-sm mt-6 w-full">
              Discuss this case
            </Link>
          </aside>
        </div>

        <div className="mt-20 border-t border-line pt-8">
          <Link
            href="/#work"
            className="text-sm font-semibold text-accent-fg transition-colors hover:text-fg"
          >
            ← Back to selected work
          </Link>
        </div>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <section className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent-fg md:pt-1.5">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-fg-soft md:text-lg">{body}</p>
    </section>
  );
}

function ListSection({
  title,
  items,
  numbered = false,
}: {
  title: string;
  items: string[];
  numbered?: boolean;
}) {
  return (
    <section className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-8">
      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent-fg md:pt-1.5">
        {title}
      </h2>
      <ul className="space-y-3">
        {items.map((entry, index) => (
          <li key={entry} className="flex gap-4 text-base leading-relaxed text-fg-soft md:text-lg">
            {numbered ? (
              <span className="mt-[0.2em] font-mono text-sm text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : (
              <span aria-hidden="true" className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            )}
            <span>{entry}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EvidenceLink({ href, label }: { href: string; label: string }) {
  if (!isSafeHttpUrl(href) || href.includes("YOUR_")) {
    return (
      <span className="block font-semibold text-muted">
        {label} (unavailable)
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block font-semibold text-accent-fg hover:text-fg"
    >
      {label} ↗
    </a>
  );
}
