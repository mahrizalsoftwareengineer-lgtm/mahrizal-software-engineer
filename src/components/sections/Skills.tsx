import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/content/site";

export function Skills() {
  return (
    <section id="skills" className="section-space section-divider">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="Stack and capabilities ready for real work."
          description="Kept concise for recruiters: hard skills for technical execution, soft skills for collaboration and delivery."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <SkillGroup title="Hard skills" items={skills.hard} accent />
          <SkillGroup title="Soft skills" items={skills.soft} />
        </div>
      </div>
    </section>
  );
}

function SkillGroup({
  title,
  items,
  accent = false,
}: {
  title: string;
  items: readonly string[];
  accent?: boolean;
}) {
  return (
    <div className="card p-6 md:p-8">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{title}</h3>
        <span className="font-mono text-xs text-muted">{String(items.length).padStart(2, "0")}</span>
      </div>
      <ul className="mt-6 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li
            key={item}
            className={`rounded-xl border px-4 py-2.5 text-[0.95rem] font-medium transition-colors ${
              accent
                ? "border-line bg-surface-strong text-fg hover:border-[var(--accent-line)] hover:text-accent-fg"
                : "border-line text-fg-soft hover:text-fg"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
