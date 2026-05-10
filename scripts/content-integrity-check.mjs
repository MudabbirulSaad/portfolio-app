import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

const publicSourceFiles = [
  "app/layout.tsx",
  "app/page.tsx",
  "components/site-header.tsx",
  "components/theme-toggle.tsx",
  "lib/portfolio-data.ts",
];

const read = (path) => readFileSync(join(root, path), "utf8");
const combinedPublicSource = publicSourceFiles.map(read).join("\n");
const pageSource = read("app/page.tsx");
const dataSource = read("lib/portfolio-data.ts");

const failures = [];

function assert(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function assertIncludes(source, expected, label = expected) {
  assert(source.includes(expected), `Missing expected content: ${label}`);
}

function assertNotMatches(source, pattern, label) {
  assert(!pattern.test(source), `Forbidden public content found: ${label}`);
}

const requiredSectionOrder = [
  "<SelectedProjectsSection />",
  "<SkillsSection />",
  "<ExperienceSection />",
  "<EducationSection />",
  "<AboutSection about={about} />",
  "<ContactSection contact={contact} />",
];

let lastIndex = -1;
for (const section of requiredSectionOrder) {
  const nextIndex = pageSource.indexOf(section);
  assert(nextIndex > lastIndex, `Section order is wrong or missing: ${section}`);
  lastIndex = nextIndex;
}

[
  '{ label: "Projects", href: "#projects" }',
  '{ label: "Skills", href: "#skills" }',
  '{ label: "Experience", href: "#experience" }',
  '{ label: "Education", href: "#education" }',
  '{ label: "Contact", href: "#contact" }',
].forEach((navigationItem) => assertIncludes(dataSource, navigationItem));

[
  "Software Developer with hands-on AI/ML experience",
  "Available now for internship and part-time software roles",
  "open to graduate and junior developer opportunities across Australia",
  "Open to internships & junior roles",
  "Graduating 2027",
  "Melbourne, Australia",
  "Full-stack microservice video platform",
  "production-deployed microservice video platform",
  "Nginx reverse proxy infrastructure",
  "Creator / Full-Stack Developer",
  "Applied AI Coursework",
  "Distinction / High Distinction",
  "spec-driven, test-aware workflow support",
  "Direct contact links for software development internship",
].forEach((snippet) => assertIncludes(dataSource, snippet));

[
  'href: "mailto:mudabbirulsaad@gmail.com"',
  'href: "https://github.com/mudabbirulsaad"',
  'href: "https://www.linkedin.com/in/mudabbirul-saad-b71a0a211/"',
  'liveUrl: "https://openreels.app"',
  'githubUrl: "https://github.com/MudabbirulSaad/xmms"',
].forEach((link) => assertIncludes(dataSource, link));

[
  [/visa/i, "visa details"],
  [/\bsubclass\b/i, "visa subclass"],
  [/\bPR goals?\b/i, "PR goals"],
  [/permanent residency/i, "PR wording"],
  [/salary/i, "salary targets"],
  [/failed/i, "failed units"],
  [/sponsorship|sponsor/i, "sponsorship"],
  [/userbase/i, "OpenReels userbase"],
  [/lack of .*users/i, "lack of users"],
  [/market traction/i, "market traction"],
  [/\btraction\b/i, "traction claim"],
  [/\brevenue\b/i, "revenue claim"],
  [/scale claims?/i, "scale claims"],
  [/high-user-count/i, "user count claim"],
].forEach(([pattern, label]) => assertNotMatches(combinedPublicSource, pattern, label));

[
  [/resume/i, "resume download"],
  [/<form\b/i, "contact form"],
  [/case-study|case study/i, "case-study content"],
  [/cms/i, "CMS content"],
  [/server action/i, "server action"],
  [/"use server"|"'use server'"/i, "server action directive"],
].forEach(([pattern, label]) => assertNotMatches(combinedPublicSource, pattern, label));

assert(!existsSync(join(root, "app/api")), "API routes are out of scope");

function findFiles(dir, predicate, matches = []) {
  if (!existsSync(dir)) {
    return matches;
  }

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      findFiles(path, predicate, matches);
    } else if (predicate(path)) {
      matches.push(path);
    }
  }

  return matches;
}

const routeHandlers = findFiles(join(root, "app"), (path) =>
  /[/\\]route\.(ts|tsx|js|jsx)$/.test(path),
);
assert(routeHandlers.length === 0, "Route handlers are out of scope");

if (failures.length) {
  console.error("Content integrity check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Content integrity check passed.");
