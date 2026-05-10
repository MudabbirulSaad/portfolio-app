import { portfolioData } from "@/lib/portfolio-data";
import { SiteHeader } from "@/components/site-header";
import { Code, ExternalLink, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import type {
  AboutContent,
  ContactContent,
  EducationEntry,
  ExperienceEntry,
  Project,
  SkillGroup,
} from "@/lib/portfolio-data";

const actionClassNames = {
  primary:
    "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)] hover:bg-transparent hover:text-[var(--accent)]",
  secondary:
    "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
} as const;

function ContactSection({ contact }: { contact: ContactContent }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-32 border-t border-[var(--border)]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:px-8">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
          >
            Direct Contact Links
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
            {contact.intro}
          </p>
        </div>

        <address className="not-italic">
          <div className="grid gap-3">
            {contact.links.map((link) => {
              const Icon = link.href.startsWith("mailto:")
                ? Mail
                : link.href.includes("github.com")
                  ? Code
                  : ExternalLink;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="group flex min-h-16 items-center gap-4 border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left shadow-sm transition-colors hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--background)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[var(--foreground)]">
                      {link.label}
                    </span>
                    <span className="mt-1 block break-words text-sm leading-6 text-[var(--muted)]">
                      {link.value}
                    </span>
                  </span>
                </a>
              );
            })}

            <div className="flex min-h-16 items-center gap-4 border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
                <MapPin aria-hidden="true" size={18} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[var(--foreground)]">
                  Location
                </span>
                <span className="mt-1 block text-sm leading-6 text-[var(--muted)]">
                  {contact.location}
                </span>
              </span>
            </div>
          </div>
        </address>
      </div>
    </section>
  );
}

function EducationCard({ entry }: { entry: EducationEntry }) {
  return (
    <article className="grid gap-6 border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          {entry.institution}
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]">
          {entry.degree}
        </h3>
        <p className="mt-3 text-base leading-7 text-[var(--muted)]">
          Expected graduation:{" "}
          <span className="font-semibold text-[var(--foreground)]">
            {entry.expectedGraduation}
          </span>
        </p>

        <ul className="mt-6 grid gap-3 text-sm leading-6 text-[var(--muted)]">
          {entry.highlights.map((highlight) => (
            <li key={highlight} className="border-l-2 border-[var(--border)] pl-3">
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-[var(--border)] bg-[var(--background)] p-4">
        <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          AI Core Results
        </h4>
        <dl className="mt-4 grid gap-3">
          {entry.aiCoreUnits.map((unit) => (
            <div key={unit.label}>
              <dt className="text-sm font-medium text-[var(--foreground)]">
                {unit.label}
              </dt>
              <dd className="mt-1 text-sm text-[var(--muted)]">{unit.result}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-32 border-t border-[var(--border)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          Education
        </p>
        <h2
          id="education-heading"
          className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
        >
          Computer Science Foundation
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          Current software development degree work with concise AI/ML coursework
          evidence and completed Distinction / High Distinction results.
        </p>

        <div className="mt-8 grid gap-5">
          {portfolioData.education.map((entry) => (
            <EducationCard key={entry.institution} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection({ about }: { about: AboutContent }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-32 border-t border-[var(--border)]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
          >
            {about.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
            {about.intro}
          </p>

          <div className="mt-7 grid gap-4 text-base leading-7 text-[var(--muted)]">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside
          aria-label="About evidence summary"
          className="border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Hiring Evidence
          </h3>
          <dl className="mt-5 grid gap-5">
            {about.evidence.map((item) => (
              <div key={item.label}>
                <dt className="text-sm font-semibold text-[var(--foreground)]">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function ExperienceCard({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  const headingId = `experience-entry-${index + 1}`;

  return (
    <article
      aria-labelledby={headingId}
      className="grid gap-6 border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
          {entry.timeframe}
        </p>
        <p className="mt-3 text-base font-semibold text-[var(--foreground)]">
          {entry.organization}
        </p>
      </div>

      <div>
        <h3
          id={headingId}
          className="text-xl font-semibold tracking-normal text-[var(--foreground)]"
        >
          {entry.title}
        </h3>
        <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
          {entry.summary}
        </p>

        <ul className="mt-5 grid gap-3 text-sm leading-6 text-[var(--muted)]">
          {entry.highlights.map((highlight) => (
            <li key={highlight} className="border-l-2 border-[var(--border)] pl-3">
              {highlight}
            </li>
          ))}
        </ul>

        {entry.stack?.length ? (
          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`${entry.title} technologies and practices`}
          >
            {entry.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm font-medium text-[var(--foreground)]"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-32 border-t border-[var(--border)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          Experience
        </p>
        <h2
          id="experience-heading"
          className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
        >
          Delivery and Applied AI Experience
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          Practical evidence from production project ownership and applied AI
          coursework, focused on software delivery, architecture,
          infrastructure, and evaluated machine learning workflows.
        </p>

        <div className="mt-8 grid gap-5">
          {portfolioData.experience.map((entry, index) => (
            <ExperienceCard
              key={`${entry.organization}-${entry.title}`}
              entry={entry}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroupCard({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <article className="grid gap-5 border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border)] bg-[var(--background)] text-sm font-semibold text-[var(--accent)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="text-lg font-semibold tracking-normal text-[var(--foreground)]">
            {group.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {group.description}
          </p>
        </div>
      </div>

      <p className="border-l-2 border-[var(--accent)] pl-4 text-sm leading-6 text-[var(--muted)]">
        {group.evidence}
      </p>

      <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm font-medium text-[var(--foreground)]"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}

function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-32 border-t border-[var(--border)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          Skills
        </p>
        <h2
          id="skills-heading"
          className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
        >
          Capability Map
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          Practical capabilities grouped by how they show up in software
          delivery: fundamentals, application work, backend systems, applied
          AI/ML, infrastructure, Linux workflows, and reviewed AI-assisted
          engineering habits.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {portfolioData.skills.map((group, index) => (
            <SkillGroupCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid gap-8 border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-semibold tracking-normal text-[var(--foreground)]">
            {project.title}
          </h3>
          {project.featured ? (
            <span className="rounded-full border border-[var(--accent)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Featured
            </span>
          ) : null}
        </div>

        <p className="mt-3 text-lg font-medium leading-7 text-[var(--foreground)]">
          {project.subtitle}
        </p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted)]">
          {project.description}
        </p>

        {project.metrics?.length ? (
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.metrics.map((metric) => (
              <div
                key={`${metric.label}-${metric.value}`}
                className="border border-[var(--border)] bg-[var(--background)] px-4 py-3"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  {metric.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Stack
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm font-medium text-[var(--foreground)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Architecture
            </h4>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-[var(--muted)]">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="border-l-2 border-[var(--border)] pl-3"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {project.liveUrl || project.githubUrl ? (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--background)] transition-colors hover:bg-transparent hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink aria-hidden="true" size={16} />
                Visit OpenReels
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                target="_blank"
                rel="noreferrer"
              >
                <Code aria-hidden="true" size={16} />
                View GitHub repository
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {project.image ? (
        <figure className="overflow-hidden border border-[var(--border)] bg-[var(--background)]">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </figure>
      ) : null}
    </article>
  );
}

function SelectedProjectsSection() {
  const featuredProjects = portfolioData.projects.filter(
    (project) => project.featured,
  );
  const otherProjects = portfolioData.projects.filter(
    (project) => !project.featured,
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-32 border-t border-[var(--border)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
          Projects
        </p>
        <h2
          id="projects-heading"
          className="mt-3 text-2xl font-semibold tracking-normal text-[var(--foreground)]"
        >
          Selected Projects
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
          Project evidence focused on shipped software, service boundaries,
          infrastructure, and practical implementation decisions.
        </p>

        <div className="mt-8 grid gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
          {otherProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { about, contact, hero } = portfolioData;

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

        <SelectedProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <AboutSection about={about} />
        <ContactSection contact={contact} />
      </main>
    </>
  );
}
