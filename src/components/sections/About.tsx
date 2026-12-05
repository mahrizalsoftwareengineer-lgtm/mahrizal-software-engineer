import { about, site } from "@/content/site";

export function About() {
  return (
    <section id="about" className="section-space section-divider">
      <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="h-section mt-4">{about.headline}</h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-fg-soft md:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <aside className="card card-glow h-fit p-6 md:p-8 lg:sticky lg:top-28">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Working principles
          </h3>
          <ol className="mt-6 space-y-5">
            {about.principles.map((item, index) => (
              <li key={item} className="flex gap-4">
                <span className="font-mono text-sm text-accent-fg">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-fg">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
            Based in {site.location}. Open for remote / hybrid conversations.
          </p>
        </aside>
      </div>
    </section>
  );
}
