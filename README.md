# README Generator

[![CI](https://github.com/PHTMGatt/07-Readme-Gen/actions/workflows/ci.yml/badge.svg)](https://github.com/PHTMGatt/07-Readme-Gen/actions/workflows/ci.yml)

A command-line tool that asks 15 questions about a project and writes a formatted `README.md` from the answers.

**See what it makes:** [docs/example-README.md](docs/example-README.md)

```
? Please name your Project. Trail Log
? Please describe the purpose and functionality of this project. Keeps a list of hikes
? Please select a license applicable to this project. (Use arrow keys)
> MIT
  APACHE 2.0
  Boost 1.0
```

Solo coursework project by Bryen Gatt. It runs in a terminal, so there is no live site.

## Run it

Needs Node.js 22 or newer.

```bash
git clone https://github.com/PHTMGatt/07-Readme-Gen.git
cd 07-Readme-Gen
npm install
npm start                        # writes output/README.md
npm start -- docs/my-README.md   # or choose the path
```

The command never writes over an existing file. If the path is taken, it says so before asking anything.

## What it does

- **Only writes what you answered:** a blank answer leaves its section out, instead of printing an empty heading or a broken link.
- **Links that work:** the table of contents is built from the sections in the file, using GitHub's own heading ids.
- **Licenses:** MIT, Apache 2.0, Boost 1.0, MPL 2.0, BSD 2-Clause, BSD 3-Clause or none, each with a badge and a link.
- **Checks input:** the project needs a name, and an email has to look like one (or be left blank).

## Test it

```bash
npm test
```

The tests check that every table-of-contents link has a heading, that blank answers leave nothing behind, that license badges are valid, and that an existing file is never replaced. GitHub Actions runs them on every push to `main` and on every pull request into it.

## How it is built

| File | Job |
|---|---|
| `index.js` | The questions, and writing the file |
| `utils/generateMarkdown.js` | Turns the answers into Markdown |
| `docs/make-example.mjs` | Rebuilds the example README |

Node.js (ES modules) and [Inquirer](https://github.com/SBoudrias/Inquirer.js) 8 for the prompts.

## What I learned

- Building an interactive command-line tool and checking answers as they are typed.
- Keeping the text-building code apart from the prompts, so it can be tested without a terminal.
- Opening a file with the `wx` flag, so "does it exist?" and "write it" cannot disagree.
