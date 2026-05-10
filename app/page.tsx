import { portfolioData } from "@/lib/portfolio-data";
import { SiteHeader } from "@/components/site-header";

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
          className="mx-auto grid min-h-[calc(100svh-7.5rem)] w-full max-w-6xl content-center px-5 py-20 sm:px-6 lg:px-8"
        >
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              Software developer portfolio
            </p>
            <h1
              id="hero-heading"
              className="text-4xl font-semibold tracking-normal text-[var(--foreground)] sm:text-5xl"
            >
              {hero.name}
            </h1>
            <p className="mt-5 text-xl leading-8 text-[var(--muted)] sm:text-2xl">
              {hero.role}
            </p>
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
