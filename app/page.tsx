import { portfolioData } from "@/lib/portfolio-data";
import { SiteHeader } from "@/components/site-header";

const actionClassNames = {
  primary:
    "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)] hover:bg-transparent hover:text-[var(--accent)]",
  secondary:
    "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
} as const;

const shellSections = [
  {
    id: "projects",
    title: "Projects",
    description: "Selected project evidence will be presented here.",
  },
  {
    id: "skills",
    title: "Skills",
    description: "Capability groups will be presented here.",
  },
  {
    id: "experience",
    title: "Experience",
    description: "Project and applied coursework experience will be presented here.",
  },
  {
    id: "education",
    title: "Education",
    description: "Education details will be presented here.",
  },
  {
    id: "contact",
    title: "Contact",
    description: "Direct contact links will be presented here.",
  },
] as const;

export default function Home() {
  const { hero } = portfolioData;

  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        <section
          aria-labelledby="hero-heading"
          className="mx-auto grid min-h-[calc(100svh-7.5rem)] w-full max-w-6xl content-center px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                Software developer portfolio
              </p>
              <h1
                id="hero-heading"
                className="text-4xl font-semibold tracking-normal text-[var(--foreground)] sm:text-5xl lg:text-6xl"
              >
                {hero.name}
              </h1>
              <p className="mt-5 text-2xl leading-8 text-[var(--foreground)] sm:text-3xl">
                {hero.role}
              </p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                {hero.summary}
              </p>

              <div
                aria-label="Portfolio credibility markers"
                className="mt-8 flex flex-wrap gap-3"
              >
                {hero.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--foreground)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {hero.actions.map((action) => (
                  <a
                    key={action.href}
                    href={action.href}
                    className={`${actionClassNames[action.variant]} inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]`}
                  >
                    {action.label}
                  </a>
                ))}
              </div>
            </div>

            <aside
              aria-label="Availability"
              className="border-l-4 border-[var(--accent)] bg-[var(--surface)] px-5 py-5 text-base leading-7 text-[var(--muted)] shadow-sm"
            >
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                Availability
              </p>
              <p className="mt-3">{hero.availability}</p>
            </aside>
          </div>
        </section>

        {shellSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-32 border-t border-[var(--border)]"
          >
            <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                {section.title}
              </p>
              <h2
                id={`${section.id}-heading`}
                className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
              >
                {section.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
                {section.description}
              </p>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
