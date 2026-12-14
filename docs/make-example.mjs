// Rebuilds docs/example-README.md from fixed answers: node docs/make-example.mjs
import fs from "node:fs";
import generateMarkdown from "../utils/generateMarkdown.js";

const answers = {
  title: "Trail Log",
  description: "Keeps a list of the trails you have hiked, with distance and date.",
  screenshot: "",
  link: "",
  license: "MIT",
  require: "express, pg",
  features: "Add, edit and sort trails. Export the list to CSV.",
  technologies: "Node.js, Express and PostgreSQL",
  creator: "octocat",
  email: "octocat@example.com",
  contributors: "",
  test: "npm test",
  video: "",
  usage: "npm start, then open http://localhost:3000",
  installation: "npm install",
};

fs.writeFileSync(new URL("./example-README.md", import.meta.url), generateMarkdown(answers));
