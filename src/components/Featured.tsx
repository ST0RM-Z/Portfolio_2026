type Link = { label: string; href: string };

type FeaturedProject = {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  links: Link[];
};

// Hand-picked projects with something live to try. Update this list by hand.
const FEATURED: FeaturedProject[] = [
  {
    title: "Game Day Sync",
    tagline: "Team schedules, straight into your calendar",
    description:
      "Pick a team across football, cricket, NBA, NFL, NHL, MLB or Formula 1 and subscribe to its schedule. A webcal feed keeps Apple, Google or Outlook calendars updated with new fixtures and results.",
    stack: ["React", "Vite", "Tailwind", "Node.js", "Express", "MongoDB"],
    links: [{ label: "Live demo", href: "https://sports-db.vercel.app" }],
  },
  {
    title: "DynaWallpaper",
    tagline: "A phone wallpaper that updates itself",
    description:
      "A Python serverless API that renders a timezone-aware calendar wallpaper on every request, with holidays and a daily quote, sized for any phone screen.",
    stack: ["Python", "Pillow", "Vercel Serverless", "Docker"],
    links: [{ label: "Live demo", href: "https://dyna-wallpaper.vercel.app" }],
  },
  {
    title: "filo",
    tagline: "Privacy-first file organizer, published on npm",
    description:
      "A command-line tool for macOS and Windows that sorts a messy folder in one command, with a dry-run preview, session logs and full rollback. Runs locally, nothing leaves your machine.",
    stack: ["Node.js", "CLI", "npm"],
    links: [
      { label: "npm package", href: "https://www.npmjs.com/package/filo-organizer" },
      { label: "Source", href: "https://github.com/ST0RM-Z/filo" },
    ],
  },
];

export default function Featured() {
  return (
    <section id="featured" className="scroll-mt-20 mb-8">
      <h2 className="text-3xl font-bold text-ink text-center mb-4">Featured Work</h2>
      <p className="text-center text-ink/60 mb-12">Projects you can try right now.</p>
      <div className="grid gap-8 md:grid-cols-3">
        {FEATURED.map((p) => (
          <article
            key={p.title}
            className="flex flex-col border border-ink/10 rounded-2xl p-8 bg-ink/5 hover:border-blue-600/50 dark:hover:border-blue-500/50 transition-colors"
          >
            <h3 className="text-2xl font-bold text-ink mb-1">{p.title}</h3>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-300 mb-4">{p.tagline}</p>
            <p className="text-ink/70 text-sm leading-relaxed mb-6">{p.description}</p>
            <ul className="mt-auto flex flex-wrap gap-2 mb-6" aria-label="Tech stack">
              {p.stack.map((s) => (
                <li key={s} className="bg-ink/10 px-2 py-1 rounded-md text-xs text-ink/90">
                  {s}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-300 font-semibold text-sm hover:text-ink transition-colors"
                >
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
