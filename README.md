# Access & Subtitle QA Toolkit

A portfolio and learning project for checking selected HTML accessibility issues and subtitle-file structure.

<p>
  <a href="https://marikamatala.github.io/access-subtitle-qa-toolkit/"><img src="https://img.shields.io/badge/Live%20Browser%20Demo-Open-8E3F27?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Open browser demo"></a>
  <a href="https://github.com/MarikaMatala/access-subtitle-qa-toolkit/actions"><img src="https://img.shields.io/badge/GitHub%20Actions-Quality%20checks-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions"></a>
</p>

> The browser demo is a lightweight JavaScript implementation, not a complete WCAG audit. The PHP command-line auditor is a separate tool.


## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for a Mermaid architecture diagram, component map and data-flow notes.

## What it does

- Checks selected HTML issues: document title and language, image alternative text, heading order, form labels and accessible names.
- Checks SRT and WebVTT structure, timestamps, cue order, overlaps, empty cues and long lines.
- Includes sample inputs, local file selection and downloadable text reports.
- Provides Finnish and English interface content.

## Components and status

| Component | Status |
|---|---|
| Browser demo (HTML, CSS, JavaScript) | Published client-side demo |
| PHP accessibility auditor | Separate CLI module with basic regression tests |

## Try the project

**Browser demo:** open the [live demo](https://marikamatala.github.io/access-subtitle-qa-toolkit/), select or paste sample HTML or subtitle content, and run the relevant check. The demo processes inputs locally in the browser; do not enter confidential or personal information.

**PHP command-line auditor:** requires PHP 8.1+ with the DOM and libxml extensions. From the repository root, run:

```bash
php accessibility-auditor/bin/audit.php path/to/page.html
```

The command prints a JSON report and does not modify the input file. To run the basic tests:

```bash
cd accessibility-auditor
php tests/run.php
```

## My role and technology

I developed the project concept and scope, implemented the PHP command-line auditor and its basic tests, built the browser demonstration, researched accessibility requirements, and maintain the documentation and automated checks.

**Technology:** HTML, CSS, JavaScript, PHP 8.1+, DOM/libxml, Playwright, axe-core and GitHub Actions.

## Quality and limitations

GitHub Actions checks static HTML, JavaScript syntax, Node.js regression tests, local links and PHP syntax/basic tests. Browser tests use Playwright and axe-core. Automated findings are indicative and require human review; they cannot prove full WCAG conformance or replace keyboard and screen-reader testing.

See the [project roadmap](ROADMAP.md) for implemented milestones, design rationale and possible next directions. The [changelog](CHANGELOG.md) records repository changes. See [SECURITY.md](SECURITY.md) for security guidance. The project is distributed under the [MIT License](LICENSE); third-party materials remain subject to their own terms.
