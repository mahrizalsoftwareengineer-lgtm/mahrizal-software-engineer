import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-24 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.16),transparent)] blur-2xl"
      />

      <div className="container-page grid items-center gap-14 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-fg-soft">
            <span className="status-dot" aria-hidden="true" />
            Open to opportunities · {site.location}
          </p>

          <h1 className="display rise rise-delay-1 mt-7 text-5xl text-fg sm:text-6xl md:text-7xl">
            {site.name}
            <span className="mt-3 block text-[0.55em] leading-tight">
              <span className="text-gradient">{site.title}</span>
            </span>
          </h1>

          <p className="rise rise-delay-2 mt-5 font-mono text-sm text-muted md:text-[0.95rem]">
            {site.titleSupport}
          </p>

          <p className="rise rise-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-fg-soft md:text-xl">
            {site.tagline}
          </p>

          <div className="rise rise-delay-3 mt-9 flex flex-wrap gap-3">
            <Link href="/#work" className="btn btn-primary">
              View selected work
              <span aria-hidden="true">→</span>
            </Link>
            <Link href={site.resumeUrl} className="btn btn-ghost">
              View CV
            </Link>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              GitHub ↗
            </a>
            <Link href="/#contact" className="btn btn-ghost">
              Contact me
            </Link>
          </div>
        </div>

        <div className="rise rise-delay-2 mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
          <div className="float card card-glow p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
            <div className="relative grid place-items-center overflow-hidden rounded-2xl border border-line bg-[radial-gradient(120%_90%_at_50%_0%,rgba(52,211,153,0.18),transparent_60%)] py-10">
              <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
              <div className="relative rounded-full bg-gradient-to-br from-accent to-accent-2 p-[3px] shadow-[0_0_60px_-10px_rgba(52,211,153,0.55)]">
                <div className="relative h-44 w-44 overflow-hidden rounded-full bg-white md:h-48 md:w-48">
                  <Image
                    src={site.photo}
                    alt={site.photoAlt}
                    fill
                    priority
                    sizes="192px"
                    className="scale-[1.12] object-cover object-[center_30%]"
                  />
                </div>
              </div>
            </div>
            <div className="px-2 pb-2 pt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-fg">{site.fullName}</p>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent-fg hover:text-fg"
                  aria-label={`GitHub profile: ${site.githubHandle}`}
                >
                  @github ↗
                </a>
              </div>
              <p className="mt-1 text-sm text-muted">{site.availability}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {site.heroStack.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
