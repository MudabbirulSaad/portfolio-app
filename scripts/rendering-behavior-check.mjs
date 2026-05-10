import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = process.cwd();

const read = (path) => readFileSync(join(root, path), "utf8");

const dataSource = read("lib/portfolio-data.ts");
const pageSource = read("app/page.tsx");
const headerSource = read("components/site-header.tsx");
const themeToggleSource = read("components/theme-toggle.tsx");

const failures = [];

function assert(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function assertIncludes(source, expected, label = expected) {
  assert(source.includes(expected), `Missing expected rendering contract: ${label}`);
}

function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isHttpUrl(value, host) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (!host || url.hostname === host);
  } catch {
    return false;
  }
}

function loadPortfolioData() {
  const compiled = ts.transpileModule(dataSource, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: "lib/portfolio-data.ts",
  });

  const context = vm.createContext({
    exports: {},
    module: { exports: {} },
  });

  vm.runInContext(compiled.outputText, context, {
    filename: "lib/portfolio-data.ts",
    timeout: 1000,
  });

  return {
    portfolioData: context.exports.portfolioData,
    projectCategories: context.exports.projectCategories,
  };
}

const { portfolioData, projectCategories } = loadPortfolioData();

assert(isRecord(portfolioData), "portfolioData must export an object");
assert(Array.isArray(projectCategories), "projectCategories must export an array");

const expectedSectionIds = ["projects", "skills", "experience", "education", "contact"];
const expectedNavigation = expectedSectionIds.map((id) => `#${id}`);

const navigation = portfolioData?.navigation ?? [];
assert(
  Array.isArray(navigation) &&
    navigation.length === expectedNavigation.length &&
    navigation.every((item, index) => item.href === expectedNavigation[index]),
  "navigation must target the expected page sections in order",
);

for (const id of expectedSectionIds) {
  assertIncludes(pageSource, `id="${id}"`, `section target #${id}`);
}

for (const item of navigation) {
  assert(isNonEmptyString(item.label), `navigation label is required for ${item.href}`);
  assert(
    expectedNavigation.includes(item.href),
    `navigation href must target a known section: ${item.href}`,
  );
}

const requiredCollections = ["projects", "skills", "experience", "education"];
for (const key of requiredCollections) {
  assert(
    Array.isArray(portfolioData?.[key]) && portfolioData[key].length > 0,
    `${key} must contain at least one entry`,
  );
}

assert(isRecord(portfolioData?.hero), "hero content is required");
assert(isRecord(portfolioData?.about), "about content is required");
assert(isRecord(portfolioData?.contact), "contact content is required");

for (const field of ["name", "role", "summary", "availability"]) {
  assert(isNonEmptyString(portfolioData.hero?.[field]), `hero.${field} is required`);
}

assert(
  Array.isArray(portfolioData.hero?.actions) &&
    portfolioData.hero.actions.length > 0 &&
    portfolioData.hero.actions.every((action) =>
      expectedNavigation.includes(action.href) &&
      isNonEmptyString(action.label) &&
      ["primary", "secondary"].includes(action.variant),
    ),
  "hero actions must be labeled and point to known sections",
);

const projects = portfolioData.projects ?? [];
const featuredProjects = projects.filter((project) => project.featured);
assert(featuredProjects.length > 0, "at least one featured project is required");

for (const project of projects) {
  assert(isNonEmptyString(project.title), "project title is required");
  assert(isNonEmptyString(project.subtitle), `${project.title} subtitle is required`);
  assert(isNonEmptyString(project.description), `${project.title} description is required`);
  assert(
    projectCategories.includes(project.category),
    `${project.title} category must be in projectCategories`,
  );
  assert(typeof project.featured === "boolean", `${project.title} featured flag is required`);
  assert(
    Array.isArray(project.highlights) &&
      project.highlights.length > 0 &&
      project.highlights.every(isNonEmptyString),
    `${project.title} highlights are required`,
  );
  assert(
    Array.isArray(project.stack) &&
      project.stack.length > 0 &&
      project.stack.every(isNonEmptyString),
    `${project.title} stack is required`,
  );

  if (project.liveUrl) {
    assert(isHttpUrl(project.liveUrl), `${project.title} liveUrl must be an HTTPS URL`);
  }

  if (project.githubUrl) {
    assert(
      isHttpUrl(project.githubUrl, "github.com"),
      `${project.title} githubUrl must be a GitHub HTTPS URL`,
    );
  }

  if (project.metrics) {
    assert(
      Array.isArray(project.metrics) &&
        project.metrics.length > 0 &&
        project.metrics.every(
          (metric) => isNonEmptyString(metric.label) && isNonEmptyString(metric.value),
        ),
      `${project.title} metrics must have labels and values when present`,
    );
  }

  if (project.image) {
    assert(isNonEmptyString(project.image.src), `${project.title} image src is required`);
    assert(isNonEmptyString(project.image.alt), `${project.title} image alt is required`);
    assert(Number.isInteger(project.image.width), `${project.title} image width is required`);
    assert(Number.isInteger(project.image.height), `${project.title} image height is required`);
  }
}

const openReels = featuredProjects.find((project) => project.title === "OpenReels");
assert(Boolean(openReels), "OpenReels must remain a featured project");
assert(openReels?.liveUrl === "https://openreels.app", "OpenReels live link is required");
assert(
  openReels?.githubUrl === "https://github.com/MudabbirulSaad/xmms",
  "OpenReels GitHub link is required",
);

[
  "portfolioData.projects.filter",
  "project.featured",
  "project.metrics?.length",
  "project.liveUrl",
  "project.githubUrl",
  "project.image",
  "<Image",
  "project.image.alt",
  "project.image.width",
  "project.image.height",
].forEach((contract) => assertIncludes(pageSource, contract));

const contactLinks = portfolioData.contact?.links ?? [];
const email = contactLinks.find((link) => link.href.startsWith("mailto:"));
const github = contactLinks.find((link) => link.href.includes("github.com"));
const linkedin = contactLinks.find((link) => link.href.includes("linkedin.com"));

assert(
  email?.href === "mailto:mudabbirulsaad@gmail.com" &&
    email.value === "mudabbirulsaad@gmail.com",
  "email contact link must be present and correctly formed",
);
assert(
  isHttpUrl(github?.href, "github.com") && isNonEmptyString(github.value),
  "GitHub contact link must be present and correctly formed",
);
assert(
  isHttpUrl(linkedin?.href, "www.linkedin.com") && isNonEmptyString(linkedin.value),
  "LinkedIn contact link must be present and correctly formed",
);

[
  "contact.links.map",
  "href={link.href}",
  "aria-label={`${link.label}: ${link.value}`}",
  'target={link.href.startsWith("http") ? "_blank" : undefined}',
  "rel={link.href.startsWith(\"http\") ? \"noreferrer\" : undefined}",
].forEach((contract) => assertIncludes(pageSource, contract));

[
  "portfolioData.navigation.map",
  "href={item.href}",
  "Primary navigation",
  "Primary navigation mobile",
].forEach((contract) => assertIncludes(headerSource, contract));

[
  "aria-label={label}",
  "title={label}",
  "Switch to",
  "Toggle color theme",
  "setTheme(nextTheme)",
].forEach((contract) => assertIncludes(themeToggleSource, contract));

if (failures.length) {
  console.error("Rendering behavior check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Rendering behavior check passed.");
