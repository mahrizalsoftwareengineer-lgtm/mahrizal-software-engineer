import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PrintCvButton } from "@/components/PrintCvButton";
import { experience, githubRepos, resume, site, skills } from "@/content/site";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `Resume of ${site.fullName} — ${site.title}.`,
  alternates: {
    canonical: absoluteUrl("/resume"),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ResumePage() {
  return (
    <div className="pb-24 pt-28 md:pt-32">
      <div className="container-page max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="text-sm font-medium text-fg-soft transition-colors hover:text-fg"
          >
            ← Home
          </Link>
          <div className="flex flex-wrap gap-3">
            <PrintCvButton />
            <Link href="/#contact" className="btn btn-ghost btn-sm">
              Contact
            </Link>
          </div>
        </div>

        <div className="cv-sheet theme-paper mt-6 rounded-[1.5rem] border border-white/10 p-7 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-10 md:p-14">
          <header className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-center">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface md:h-28 md:w-28">
              <Image
                src={site.photo}
                alt={site.photoAlt}
                fill
                sizes="112px"
                className="object-cover object-[center_15%]"
                priority
              />
            </div>
            <div className="min-w-0">
              <h1 className="display text-4xl text-fg md:text-5xl">{site.fullName}</h1>
              <p className="mt-2 text-lg font-semibold text-accent-fg">{site.title}</p>
              <p className="mt-1 text-fg-soft">{site.titleSupport}</p>
              <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                <span>{site.location}</span>
                <span aria-hidden="true">·</span>
                <span className="break-all">{site.email}</span>
                <span aria-hidden="true">·</span>
                <span>{site.phoneDisplay}</span>
              </p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent-fg hover:text-fg"
                >
                  GitHub · {site.githubHandle}
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent-fg hover:text-fg"
                >
                  LinkedIn
                </a>
              </p>
            </div>
          </header>

          <CvSection title="Summary">
            <p className="leading-relaxed text-fg-soft">{resume.summary}</p>
          </CvSection>

          <CvSection title="Experience">
            <div className="space-y-8">
              {experience.map((item) => (
                <div key={`${item.company}-${item.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-fg">{item.company}</h3>
                    <span className="font-mono text-xs text-muted">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent-fg">{item.role}</p>
                  <p className="mt-2 leading-relaxed text-fg-soft">{item.summary}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-fg-soft marker:text-accent">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CvSection>

          <CvSection title="Selected work">
            <ul className="space-y-3">
              {resume.selectedWork.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-fg">{item.title}</p>
                  <p className="text-sm leading-relaxed text-fg-soft">{item.detail}</p>
                </li>
              ))}
            </ul>
          </CvSection>

          <CvSection title="GitHub">
            <p className="text-sm">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all font-semibold text-accent-fg hover:text-fg"
              >
                {site.github}
              </a>
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-fg-soft marker:text-accent">
              {githubRepos.map((repo) => (
                <li key={repo.url}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent-fg hover:text-fg"
                  >
                    {repo.name}
                  </a>
                  {" — "}
                  {repo.description}
                </li>
              ))}
            </ul>
          </CvSection>

          <CvSection title="Skills">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-fg">Hard skills</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-soft">{skills.hard.join(" · ")}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-fg">Soft skills</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-soft">{skills.soft.join(" · ")}</p>
              </div>
            </div>
          </CvSection>
        </div>
      </div>
    </div>
  );
}

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9 grid gap-3 md:grid-cols-[160px_1fr] md:gap-8">
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted md:pt-1">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
