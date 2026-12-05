# Mahrizal — Software Engineer Portfolio

Personal portfolio of **Mahrizal**, AI Developer and Software Engineer based in Bogor, Indonesia.

**Live site:** https://mahrizal-software-engineer.vercel.app

## Overview

A fast, single-page portfolio with case studies, work experience, skills and a printable resume.

- Case studies with a dedicated page per project (`/work/[slug]`)
- Printable resume page (`/resume`)

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- Deployed on [Vercel](https://vercel.com)

## SEO

- Metadata, Open Graph and Twitter cards
- Generated `sitemap.xml` and `robots.txt`
- JSON-LD structured data (Person, WebSite, case studies)
- Canonical URLs and a dynamic Open Graph image

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Project structure

```
src/
├── app/            # Routes, layout, sitemap, robots, OG image
│   ├── resume/     # Printable resume
│   └── work/       # Case study pages
├── components/     # Header, footer and page sections
├── content/
│   ├── site.ts     # Profile, contact, roles, skills, experience
│   └── cases.ts    # Case studies
└── lib/            # SEO and security helpers
public/             # Static assets and images
```

Most content changes only need edits to the files in `src/content/`.

## Deployment

The site deploys automatically on Vercel. Pushes to `main` update production, and other branches get preview deployments.

## Contact

- Website: https://mahrizal-software-engineer.vercel.app
- GitHub: [@mahrizalsoftwareengineer-lgtm](https://github.com/mahrizalsoftwareengineer-lgtm)
