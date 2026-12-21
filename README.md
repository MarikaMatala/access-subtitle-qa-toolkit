# Access & Subtitle QA Toolkit

A portfolio and learning project for checking selected HTML accessibility issues and subtitle-file structure.

**Live browser demo:** [Access & Subtitle QA Toolkit](https://marikamatala.github.io/access-subtitle-qa-toolkit/)

> **Status:** Work in progress. The browser demo is a lightweight JavaScript implementation. It is not a complete WCAG audit and does not run the separate PHP CLI auditor or a production Java subtitle engine.

## What it does

- Checks selected HTML issues, including document title and language, image alternative text, heading order, form labels and accessible names.
- Checks SRT and WebVTT structure, timestamps, cue order, overlaps, empty cues and long lines.
- Includes sample inputs, local file selection and downloadable text reports.
- Provides Finnish and English interface content.
- Processes pasted HTML and selected files locally in the browser; do not enter confidential or personal information in a public demo.

## Modules and current boundaries

| Component | Status |
|---|---|
| Browser demo (HTML, CSS, JavaScript) | Published client-side demo |
| PHP accessibility auditor | Separate CLI module with basic regression tests |
| Java subtitle validator | Planned development |
| SQL / SQLite storage | Planned development |

Automated findings are indicative and require human review. They cannot prove that a page is fully accessible or WCAG-conformant.

## My role

I developed the project concept and scope, implemented the PHP command-line auditor and its basic tests, built the browser demonstration, researched accessibility requirements, and maintain the documentation, test resources and GitHub Actions workflows.

## Technology

HTML · CSS · JavaScript · PHP · Java (planned module) · SQL / SQLite (planned) · Playwright · axe-core · GitHub Actions

## Automated checks

[![Website quality checks](https://github.com/MarikaMatala/access-subtitle-qa-toolkit/actions/workflows/quality-checks.yml/badge.svg)](https://github.com/MarikaMatala/access-subtitle-qa-toolkit/actions/workflows/quality-checks.yml)

GitHub Actions checks static HTML, JavaScript syntax, Node.js regression tests and local links. Browser tests use Playwright and axe-core. A separate PHP workflow checks PHP syntax and basic auditor tests. Automated checks do not replace manual keyboard, screen-reader or assistive-technology testing.

## Development

The repository includes separate modules and documentation:

- `accessibility-auditor/` — PHP checks
- `subtitle-toolkit/` — planned Java validator
- `database/` — planned SQL/SQLite storage
- `docs/` — project and testing documentation
- `tests/` — regression tests and synthetic resources

Check the repository's scripts and documentation for the current setup and test commands.

## Privacy and licence

The public browser demo processes inputs locally in the browser. Avoid submitting confidential or personal data. See [SECURITY.md](SECURITY.md) for security guidance. The project is distributed under the [MIT License](LICENSE); third-party materials remain subject to their own terms.
