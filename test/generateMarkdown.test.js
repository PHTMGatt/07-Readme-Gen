import { test } from "node:test";
import assert from "node:assert/strict";
import generateMarkdown, { anchor, renderLicenseBadge } from "../utils/generateMarkdown.js";

const full = {
  title: "Demo", description: "Does things", link: "https://demo.example", screenshot: "assets/shot.png",
  license: "APACHE 2.0", require: "node", features: "fast", technologies: "JS", creator: "octo",
  email: "a@b.co", contributors: "", test: "npm test", video: "", usage: "npm start", installation: "npm i",
};

test("every table-of-contents link points at a heading that exists", () => {
  const md = generateMarkdown(full);
  const headings = new Set([...md.matchAll(/^## (.+)$/gm)].map((m) => anchor(m[1])));
  const links = [...md.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length >= 10);
  for (const link of links) assert.ok(headings.has(link), `dead link #${link}`);
  assert.ok(links.includes("languages--dependencies"));
});

test("blank answers leave no empty sections or broken links", () => {
  const md = generateMarkdown(full);
  assert.doesNotMatch(md, /## Contributors/);
  assert.doesNotMatch(md, /## Walkthrough Video/);
  assert.doesNotMatch(md, /\]\(\)/);
  const bare = generateMarkdown({ title: "X", license: "none" });
  assert.doesNotMatch(bare, /\]\(\)|undefined|## License|## Screenshot/);
});

test("license badges are valid shields.io URLs and link to the license", () => {
  assert.match(renderLicenseBadge("APACHE 2.0"), /badge\/license-Apache_2\.0-blue\.svg\)\]\(https:\/\/opensource\.org/);
  assert.match(renderLicenseBadge("BSD 3"), /BSD_3--Clause/);
  assert.equal(renderLicenseBadge("none"), "");
  assert.match(generateMarkdown(full), /## License\nThis project is licensed under the \[APACHE 2.0 license\]/);
});

test("anchor matches GitHub's heading ids", () => {
  assert.equal(anchor("Languages & Dependencies"), "languages--dependencies");
  assert.equal(anchor("Technologies Used"), "technologies-used");
});

test("writeToFile creates the folder and never overwrites an existing file", async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const { writeToFile } = await import("../index.js");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "readme-gen-"));
  const target = path.join(dir, "out", "README.md");
  assert.equal(writeToFile(target, "first"), target);
  assert.throws(() => writeToFile(target, "second"), { code: "EEXIST" });
  assert.equal(fs.readFileSync(target, "utf8"), "first");
});
