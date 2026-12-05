import Link from "next/link";
import { getWhatsAppUrl, site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="section-space section-divider">
      <div className="container-page">
        <div className="card card-glow relative overflow-hidden p-8 md:p-14">
          <div className="grid-bg absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.18),transparent)]"
          />
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-4 max-w-3xl text-4xl text-fg md:text-6xl">
            Ready to discuss AI Developer or{" "}
            <span className="text-gradient">Software Engineer</span> roles.
          </h2>
          <p className="prose-muted mt-6 max-w-2xl text-lg">
            Reach out by email or WhatsApp, review the CV, or check GitHub for
            technical proof. Built for fast hiring conversations.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-primary">
              Email me <span aria-hidden="true">→</span>
            </a>
            <a
              href={getWhatsAppUrl(
                "Hi Mahrizal, I found your portfolio and would like to discuss an opportunity.",
              )}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <Link href={site.resumeUrl} className="btn btn-ghost">
              View CV
            </Link>
            <Link
              href={site.github}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Link>
            <Link
              href={site.linkedin}
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </Link>
          </div>

          <dl className="mt-12 grid gap-6 border-t border-line pt-8 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Email</dt>
              <dd className="mt-2 break-all text-fg">
                <a href={`mailto:${site.email}`} className="hover:text-accent-fg">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Phone / WA</dt>
              <dd className="mt-2 text-fg">{site.phoneDisplay}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Location</dt>
              <dd className="mt-2 text-fg">{site.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
