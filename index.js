import fs from "fs";
import inquirer from "inquirer";
import path from "path";
import { fileURLToPath } from "url";
import generateMarkdown from "./utils/generateMarkdown.js";

// The questions, in the order they are asked.
const questions = [
    {
      type: "input",
      name: "title",
      message: "Please name your Project.",
      validate: (value) => (value.trim() ? true : "The project needs a name."),
    },
    {
      type: "input",
      name: "description",
      message: "Please describe the purpose and functionality of this project.",
    },
    {
      type: "input",
      name: "screenshot",
      message: "Please provide the relative path to the image you want to use as the screenshot."
    },
    {
      type: "input",
      name: "link",
      message: "Please provide a URL where a user can access your deployed application."
    },
    {
      type: "list",
      name: "license",
      message: "Please select a license applicable to this project.",
      choices: ["MIT", "APACHE 2.0", "Boost 1.0", "MPL 2.0", "BSD 2", "BSD 3", "none"],
    },
    {
      type: "input",
      name: "require",
      message: "List any project dependencies here.",
    },
    {
      type: "input",
      name: "features",
      message: "List some cool features about this project here.",
    },
    {
      type: "input",
      name: "technologies",
      message:
        "State the languages or technologies associated with this project.",
    },
    {
      type: "input",
      name: "creator",
      message: "Write your GitHub username.",
    },
    {
      type: "input",
      name: "email",
      message: "Provide a valid email address.",
      validate: (value) =>
        !value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? true
          : "That doesn't look like an email address (or leave it blank).",
    },
    {
      type: "input",
      name: "contributors",
      message: "Please list any contributors. (Use GitHub usernames)",
      default: "",
    },
    {
      type: "input",
      name: "test",
      message: "Provide walkthrough of required tests if applicable.",
    },
    {
      type: "input",
      name: "video",
      message: "Please provide a URL to a video walkthrough of your project.",
    },
    {
      type: "input",
      name: "usage",
      message: "Please provide usage.",
    },
    {
      type: "input",
      name: "installation",
      message: "Please provide installation.",
    },

  ];

// Writes to output/README.md (or the path given as the first argument),
// never over an existing file. Running it in this folder used to replace
// the tool's own README.
export function writeToFile(fileName, data) {
  const target = path.resolve(process.cwd(), fileName);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, data, { flag: "wx" });
  return target;
}

const alreadyExists = (fileName) =>
  `${fileName} already exists. Move it or pass another path: npm start -- my/README.md`;

function init() {
  const fileName = process.argv[2] || path.join("output", "README.md");
  // Say so before asking 15 questions, not after.
  if (fs.existsSync(path.resolve(process.cwd(), fileName))) {
    console.error(alreadyExists(fileName));
    process.exitCode = 1;
    return;
  }
  inquirer
    .prompt(questions)
    .then((responses) => {
      const target = writeToFile(fileName, generateMarkdown(responses));
      console.log(`README written to ${target}`);
    })
    .catch((err) => {
      if (err.code === "EEXIST") {
        console.error(alreadyExists(fileName));
      } else {
        console.error(`Could not write the README: ${err.message}`);
      }
      process.exitCode = 1;
    });
}

// Run only when started directly (npm start), not when a test imports it.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  init();
}
