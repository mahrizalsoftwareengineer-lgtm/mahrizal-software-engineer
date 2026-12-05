import { SectionHeading } from "@/components/SectionHeading";
import { roles } from "@/content/site";

export function Roles() {
  return (
    <section id="roles" className="section-space section-divider">
      <div className="container-page">
        <SectionHeading
          eyebrow="Roles"
          title="Primary focus: AI Developer and Software Engineer — with analysis and delivery when needed."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role, index) => (
            <article key={role.id} className="card card-hover card-glow flex flex-col p-6">
              <span className="font-mono text-xs text-accent-fg">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-fg">{role.label}</h3>
              <p className="prose-muted mt-3 text-[0.95rem]">{role.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
