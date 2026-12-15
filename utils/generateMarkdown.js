// Builds the README text from the answers in index.js.

const LICENSES = {
  MIT: { badge: "MIT", url: "https://opensource.org/licenses/MIT" },
  "APACHE 2.0": { badge: "Apache_2.0", url: "https://opensource.org/licenses/Apache-2.0" },
  "Boost 1.0": { badge: "Boost_1.0", url: "https://www.boost.org/LICENSE_1_0.txt" },
  "MPL 2.0": { badge: "MPL_2.0", url: "https://opensource.org/licenses/MPL-2.0" },
  "BSD 2": { badge: "BSD_2--Clause", url: "https://opensource.org/licenses/BSD-2-Clause" },
  "BSD 3": { badge: "BSD_3--Clause", url: "https://opensource.org/licenses/BSD-3-Clause" },
};

const filled = (value) => typeof value === "string" ? value.trim() : "";

// GitHub's heading anchors: lower case, punctuation dropped, spaces to dashes.
export const anchor = (heading) =>
  heading.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");

export function renderLicenseBadge(license) {
  const info = LICENSES[license];
  if (!info) return "";
  return `[![License](https://img.shields.io/badge/license-${info.badge}-blue.svg)](${info.url})`;
}

export function renderLicenseSection(license) {
  const info = LICENSES[license];
  if (!info) return "";
  return `This project is licensed under the [${license} license](${info.url}).`;
}

function generateMarkdown(data) {
  const sections = [
    ["Description", filled(data.description)],
    ["Deployed Application", filled(data.link) && `[${filled(data.link)}](${filled(data.link)})`],
    ["Screenshot", filled(data.screenshot) && `![Screenshot of ${filled(data.title) || "the app"}](${filled(data.screenshot)})`],
    ["Installation", filled(data.installation)],
    ["Usage", filled(data.usage)],
    ["Features", filled(data.features)],
    ["Languages & Dependencies", filled(data.require)],
    ["Technologies Used", filled(data.technologies)],
    ["Contributors", filled(data.contributors)],
    ["Testing", filled(data.test)],
    ["Walkthrough Video", filled(data.video) && `[Watch here](${filled(data.video)})`],
    ["License", renderLicenseSection(data.license)],
    ["Questions", questions(data)],
  ].filter(([, body]) => body);

  const toc = sections.map(([heading]) => `* [${heading}](#${anchor(heading)})`).join("\n");
  const badge = renderLicenseBadge(data.license);

  return [
    `# ${filled(data.title) || "Untitled Project"}`,
    badge,
    toc && "## Table of Contents",
    toc,
    ...sections.map(([heading, body]) => `## ${heading}\n${body}`),
  ].filter(Boolean).join("\n\n") + "\n";
}

function questions(data) {
  const parts = [];
  if (filled(data.email)) parts.push(`Send questions to [${filled(data.email)}](mailto:${filled(data.email)})`);
  if (filled(data.creator)) parts.push(`visit [GitHub/${filled(data.creator)}](https://github.com/${filled(data.creator)})`);
  return parts.length ? `${parts.join(" or ")}.` : "";
}

export default generateMarkdown;
