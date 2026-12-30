# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## About

CodeKAI is a collection of programming exercises presented as numbered Markdown files (001–021+), ordered by increasing difficulty. They cover basic programming structures and are designed for coaching sessions where an experienced programmer guides a learner, or for self-study when learning a new language.

## Repository Structure

- Each exercise is a single `.md` file named `NNN-short-name.md` containing the problem statement
- `site/` is the website, generated from the exercise files by `node site/build.mjs` (no dependencies) into `site/dist`. `.github/workflows/pages.yml` publishes it to GitHub Pages on every push to `main`
- Apart from the website there is no source code, build system, or tests — this is a problem-set repo, not a codebase
- Exercises are language-agnostic; the learner picks any language

## Conventions

- Files are numbered sequentially with zero-padded 3-digit prefixes (e.g., `013-rot13.md`)
- When adding a new exercise, use the next available number and a short kebab-case name
- New exercises must also be included in a topic: extend the `{{list NNN-NNN}}` range in `site/index.html` or add a section, otherwise the site build fails
- Exercise files contain only the problem description (plain text + optional code blocks for expected output)
