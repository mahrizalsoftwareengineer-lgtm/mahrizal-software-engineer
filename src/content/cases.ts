export type RoleTag =
  | "Engineering"
  | "System Analysis"
  | "Project Manager"
  | "AI Developer";

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  tags: RoleTag[];
  year: string;
  status: "Live" | "In progress" | "Case study";
  context: string;
  problem: string;
  role: string;
  actions: string[];
  tradeoffs: string[];
  results: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  links: {
    live?: string;
    github?: string;
    demo?: string;
  };
  featured?: boolean;
  /** Internal only — never rendered on public pages */
  note?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "al-quthubi-ii",
    title: "Al Quthubi II: website and enrollment funnel for a Qur'an boarding school",
    subtitle:
      "Public website for Pondok Pesantren Al Quthubi II in Tegal — programs, daily schedule, admissions, and a WhatsApp-first registration path.",
    tags: ["Engineering"],
    year: "2026",
    status: "Live",
    featured: true,
    image: "/images/work-alquthubi-ii.jpg",
    imageAlt:
      "Homepage of alquthubiii.com — hero for Pondok Pesantren Al Quthubi II with Tahfidz, Binnadzar, and Kitab Kuning programs and a registration call to action.",
    context:
      "Pondok Pesantren Al Quthubi II is a Qur'an boarding school (pondok tahfidz) in Talang, Tegal, offering Tahfidz, Binnadzar, and Kitab Kuning programs alongside formal SMP and SMA schooling. Parents looking for a pesantren mostly search on Google and then ask questions over WhatsApp.",
    problem:
      "The school had no single place where parents could understand the programs, daily routine, requirements, and fees before contacting the admin. Information was scattered across chats and social media, so every new family started from the same repeated questions.",
    role: "Full-stack web developer — design, build, SEO, and deployment of the public website.",
    actions: [
      "Structured the site around what parents ask first: profile and teachers' sanad, programs, daily and weekly schedule, achievements, and extracurriculars.",
      "Built a clear admissions (PPDB) section with requirements, a four-step registration flow, and a transparent fee breakdown for male and female students.",
      "Made WhatsApp the primary conversion path: a persistent chat button and 'Daftar Sekarang' calls to action that lead straight to the admin.",
      "Added a gallery and video section loaded from a managed data source so the school can update content without code changes.",
      "Set up local SEO for searches like 'Pondok Tahfidz Tegal': metadata, Open Graph images, structured data (Organization/WebSite), sitemap, and robots rules.",
      "Hardened the deployment with security headers (CSP, HSTS, frame and referrer policies) and added analytics to see which pages bring in registrations.",
    ],
    tradeoffs: [
      "Chose WhatsApp over an online registration form, because that is how parents and the admin already communicate — fewer drop-offs, no new workflow for the school.",
      "Kept the site to one long, scannable landing page instead of many thin pages, so parents on mobile get the full picture in one scroll.",
    ],
    results: [
      "Live at alquthubiii.com as the school's main online presence for the 2026/2027 intake.",
      "Parents can see programs, schedule, requirements, and costs before the first chat, so admin conversations start further along.",
      "Search-ready foundation for local queries around pesantren tahfidz in Tegal.",
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Vercel",
      "SEO & structured data",
      "Google Analytics",
    ],
    links: {
      live: "https://alquthubiii.com/",
    },
  },
  {
    slug: "thoriqul-irsyad",
    title: "Thoriqul Irsyad: website and admin panel for a pesantren in Wonosobo",
    subtitle:
      "Public website for Pondok Pesantren Thoriqul Irsyad — Qur'an and kitab kuning programs, admissions, contact, and a small admin panel the school runs itself.",
    tags: ["Engineering"],
    year: "2026",
    status: "Live",
    featured: true,
    image: "/images/work-thoriqul-irsyad.jpg",
    imageAlt:
      "Homepage of ppthoriqulirsyad.com — green hero for Pondok Al Quran Wonosobo Thoriqul Irsyad with photos of students and a registration call to action.",
    context:
      "Pondok Pesantren Thoriqul Irsyad is a boarding school in Jogoyitnan, Wonosobo, known for Qur'an memorization and kitab kuning study. Families find pesantren through Google searches like 'pondok Al Quran Wonosobo' and then reach out over WhatsApp.",
    problem:
      "The school needed an official online presence that explained its programs, teacher background, fees, and registration steps, and that staff could keep up to date themselves without asking a developer for every new photo or announcement.",
    role: "Full-stack web developer — design, build, admin panel, SEO, and deployment.",
    actions: [
      "Built a multi-page site around what families look for: profile of the pesantren and its caretaker, curriculum and programs, daily to yearly activities, fees, registration, and contact.",
      "Built a protected admin panel where staff manage site content, the photo gallery, YouTube videos, and incoming contact messages.",
      "Secured the admin side with hashed credentials, JWT sessions checked in middleware, and login rate limiting with Upstash Redis.",
      "Added a public contact form that validates input with Zod and delivers messages by email through Resend.",
      "Stored gallery images and editable content in Supabase, keeping the public pages fast while content stays editable.",
      "Set up local SEO for Wonosobo searches: dedicated landing pages, metadata, Open Graph, structured data (EducationalOrganization), sitemap, robots, and Search Console verification.",
      "Added security headers (CSP, HSTS, frame and referrer policies) and Vercel Analytics.",
    ],
    tradeoffs: [
      "Built a small purpose-made admin panel instead of adopting a full CMS, so staff only see the few things they actually update.",
      "Kept WhatsApp as the main call to action, since that is how parents and the school already talk.",
    ],
    results: [
      "Live at ppthoriqulirsyad.com as the school's official website.",
      "Staff update the gallery, videos, and content on their own, and read contact messages in one place.",
      "Search-ready foundation for local queries around pondok Al Quran and kitab kuning in Wonosobo.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Upstash Redis",
      "Resend",
      "Vercel",
      "SEO & structured data",
    ],
    links: {
      live: "https://ppthoriqulirsyad.com/",
      github: "https://github.com/mahrizalsoftwareengineer-lgtm/thoriqulirsyad",
    },
  },
  {
    slug: "muc-net-timesheet",
    title: "MUC Net Timesheet: productivity dashboard for assignments",
    subtitle:
      "Analytics dashboard from MySQL timesheet data — monitoring, controlling, and data-driven decisions.",
    tags: ["AI Developer", "Engineering", "System Analysis"],
    year: "2023–2025",
    status: "Live",
    featured: true,
    context:
      "Internal teams already stored daily timesheet data in MySQL. Management needed a productivity dashboard that turned that data into insight for assignment monitoring, workload visibility, and filling compliance.",
    problem:
      "Work activity data existed, but it was hard to read for decisions. Without an analytics layer, monitoring and controlling assignments stayed manual and often late.",
    role: "AI Developer — turning timesheet data into a productivity dashboard for operational decisions.",
    actions: [
      "Extracted and processed timesheet data from MySQL into productivity metrics relevant to assignments.",
      "Built an analytics dashboard for progress monitoring, workload visibility, and timesheet compliance control.",
      "Designed actionable indicators so management could allocate resources based on actual data.",
      "Aligned business needs (what must be monitored) with the available timesheet data model.",
      "Presented insights in a UI that is usable daily — not just raw reports.",
    ],
    tradeoffs: [
      "Chose metrics that drive decisions, not a dashboard full of charts with no action.",
      "Kept queries/aggregations fast enough for daily use without over-engineering the analytics pipeline.",
    ],
    results: [
      "One operational source of truth for daily timesheet-based assignment visibility.",
      "Managers can monitor workload and compliance without manual spreadsheet collation.",
      "Resource allocation discussions shifted from assumptions to activity data.",
    ],
    stack: [
      "Laravel",
      "MySQL",
      "Data analytics",
      "Dashboard productivity",
      "PHP",
    ],
    links: {},
  },
  {
    slug: "controlled-release-delivery",
    title: "Controlled release: quality gates under a tight deadline",
    subtitle:
      "Protecting priorities, risks, and stakeholder communication until the feature is truly live.",
    tags: ["Project Manager", "Engineering"],
    year: "2024–2025",
    status: "Case study",
    featured: true,
    context:
      "An internal delivery with time pressure, cross-party dependencies, and feature expectations that kept growing near the deadline.",
    problem:
      "Without clear gates, quality slips easily: late bugs, unclear status, and uncontrolled scope.",
    role: "Technical project manager / tech lead for release coordination.",
    actions: [
      "Broke work into milestones and a monitorable critical path.",
      "Built a short risk list with mitigations (owner and fallback).",
      "Set a simple definition of done: review, light testing, and release criteria.",
      "Shared status updates non-technical stakeholders could understand — progress, blockers, decisions.",
      "Decided what to cut or postpone so the release date could hold.",
    ],
    tradeoffs: [
      "Chose a reliable ship date over forcing every feature into the release.",
      "Kept quality gates proportional — enough to prevent incidents without slowing the team.",
    ],
    results: [
      "Release shipped with consciously re-agreed scope.",
      "Stakeholders understood what made it in, what was deferred, and why.",
      "Status rhythm reduced last-week surprises for the team and business owners.",
    ],
    stack: ["Milestone planning", "Risk management", "Code review", "Release checklist"],
    links: {},
  },
];

export function getCaseBySlug(slug: string) {
  return cases.find((item) => item.slug === slug);
}

export function getFeaturedCases() {
  return cases.filter((item) => item.featured);
}

export function getPublicCases() {
  return cases.filter((item) => item.featured || item.status === "Live");
}
