import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { githubRepos, site } from "@/content/site";

export function Code() {
  return (
    <section id="code" className="section-space section-divider">
      <div className="container-page">
        <SectionHeading
          eyebrow="Code"
          title="GitHub for interviewers who want to inspect the code."
          description="Public repositories and this portfolio source. Internal work systems stay private; ask if you need a walkthrough."
          aside={
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost max-w-full font-mono text-xs"
            >
              <span className="truncate">github.com/{site.githubHandle}</span> ↗
            </a>
          }
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {githubRepos.map((repo) => (
            <li key={repo.url} className="min-w-0">
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover group flex h-full flex-col p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-surface-strong text-fg-soft"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </span>
                  <p className="min-w-0 font-mono text-sm">
                    <span className="block truncate text-xs text-muted">{site.githubHandle}/</span>
                    <span className="block break-all text-fg">{repo.name}</span>
                  </p>
                </div>
                <p className="prose-muted mt-4 flex-1">{repo.description}</p>
                <span className="mt-6 text-sm font-semibold text-accent-fg">
                  Open repo <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="prose-muted mt-8 text-sm">
          Prefer LinkedIn first?{" "}
          <Link
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent-fg hover:text-fg"
          >
            {site.linkedin.replace("https://", "")}
          </Link>
        </p>
      </div>
    </section>
  );
}
