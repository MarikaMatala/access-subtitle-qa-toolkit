# Access & Subtitle QA Toolkit

An open-source toolkit for checking web accessibility and subtitle file quality.

## Project origin, authorship and license

The original project idea, concept and direction are by **Marika Matalamäki**. This is an independent portfolio and learning project. The repository is open source under the **MIT License**; reuse, modification and redistribution of the licensed software are permitted under the license terms, including retention of the copyright and permission notice. Please credit the original project concept when presenting forks or derivative work. See [LICENSE](LICENSE) for the full legal terms.

The published browser demo processes pasted HTML and selected subtitle files locally in the browser. Do not submit confidential or personal data to a public demo. Automated findings are indicative and require human review.

## My role and responsibilities

I am the project initiator and primary developer, responsible for taking the concept from scope and documentation into working, independently testable components. My work includes:

- Defining the use cases and separating accessibility checks from subtitle-file validation.
- Implementing the PHP command-line accessibility auditor and its basic regression tests.
- Building the static HTML, CSS and JavaScript browser demonstration, including Finnish/English interface content, sample inputs and local report generation.
- Planning the Java subtitle validator and SQL/SQLite storage as separate modules, while documenting that these parts are not yet complete.
- Researching accessibility requirements and documenting the WCAG 2.2 AA target, test approach, limitations and inclusive design considerations.
- Maintaining project documentation, test resources and GitHub Actions automation, and recording what still requires functional and manual testing.

The published browser demo is a lightweight JavaScript implementation; it should not be confused with the separate PHP CLI auditor or the planned Java engine. I describe the project as work in progress and do not claim that it provides a complete WCAG audit.

## Screenshots and demo

- **Live browser demo:** [Access & Subtitle QA Toolkit](https://marikamatala.github.io/access-subtitle-qa-toolkit/)
- Screenshots: the live demo is the current visual reference; a separate screenshot gallery is not currently maintained in this README.


## Modules
- **Accessibility Auditor:** PHP-based checks for selected accessibility issues in supplied HTML.
- **Subtitle Toolkit:** Java-based validator and analyzer for SRT and WebVTT subtitle files.
- **Database:** SQL / SQLite storage for scan history and findings, planned after the standalone tools work.

Automated checks can identify common issues, but cannot prove that a website is fully accessible or WCAG-conformant.

## Browser demo

**Last updated / Viimeksi päivitetty:** 2026-11-07 15:20 (Europe/Helsinki)

The static browser interface is published on GitHub Pages:

**https://marikamatala.github.io/access-subtitle-qa-toolkit/**

The public demo is deployed automatically with GitHub Actions whenever the browser interface files are updated.

The demo currently includes:
- HTML checks for a missing page title, document language, image alternative text, skipped heading levels, form labels, and accessible names on links and buttons.
- SRT / WebVTT checks for cue structure, timestamp validity, ordering, overlaps, empty cues, long lines, and basic timing statistics.
- Built-in examples, local file selection, downloadable text reports, and English / Finnish interface language.
- Local-only processing: pasted source and selected subtitle files are processed in the browser and are not uploaded.

The browser implementation is a lightweight JavaScript demonstration. It does **not** execute the PHP CLI auditor or a production Java subtitle engine, and its rules are not a complete WCAG audit.

## Status
**Early development.** The PHP command-line auditor and its basic regression tests are available as a separate module. The browser interface is published as a client-side demo. The Java subtitle module and database remain planned development work. Functional, responsive, keyboard and assistive-technology testing of the browser interface is still required.


## Automated checks

[![Website quality checks](https://github.com/MarikaMatala/access-subtitle-qa-toolkit/actions/workflows/quality-checks.yml/badge.svg)](https://github.com/MarikaMatala/access-subtitle-qa-toolkit/actions/workflows/quality-checks.yml)

GitHub Actions validates the static HTML, checks JavaScript syntax, runs the Node.js regression suite, and checks local website links. Playwright exercises the HTML and subtitle demo flows in Chromium, while axe-core checks selected WCAG-related accessibility rules. The separate PHP workflow checks PHP syntax and the PHP auditor's basic tests. Automated accessibility results do not replace manual evaluation or assistive-technology testing.

## Technology

| Area | Technology |
|---|---|
| Accessibility Auditor | PHP |
| Subtitle Toolkit | Java |
| Database | SQL / SQLite |
| Web structure | HTML |
| Styling | CSS |
| Browser interactions | JavaScript |
| Planned browser testing | Playwright + axe-core |
| Automation | GitHub Actions |

## Accessibility commitment

The target baseline is WCAG 2.2 Level AA. Testing considers blindness and screen-reader use, low vision and eye conditions, color-vision differences, dyslexia and other reading differences, cognitive accessibility, motor access, hearing, and motion / photosensitivity.

The project combines automated regression tests with manual keyboard, magnification, contrast, screen-reader, text-spacing, reduced-motion, and responsive checks. Automated scans are not a substitute for manual evaluation or testing with people with lived experience.

## Repository structure
- accessibility-auditor/ — PHP accessibility checks
- subtitle-toolkit/ — Java subtitle validation
- database/ — SQL schema and migrations
- docs/ — project, accessibility, and UI test documentation
- index.html, styles.css, app.js — static browser demo
- tests/ — regression tests and synthetic test resources
- .github/workflows/ — CI workflows

## Planned capabilities

### Accessibility Auditor
- Inspect supplied HTML.
- Detect missing image alternative text.
- Check document title and language declarations.
- Inspect heading structure.
- Detect form controls without accessible labels.
- Identify links and buttons without detectable accessible names.
- Produce a report with findings and remediation hints.

### Subtitle Toolkit
- Parse SRT and WebVTT files.
- Validate cue structure and timestamps.
- Detect malformed, empty, or overlapping cues.
- Report unusually long lines and basic timing statistics.
- Export a validation report.

## Development principles
- Prefer official specifications and documentation.
- Keep both validators independently testable.
- Treat uploaded files as untrusted input.
- Use parameterized SQL queries.
- Explain what automated checks can and cannot establish.
- Document third-party dependencies and licenses.
- Include tests and reproducible setup instructions.

## Documentation

- [Open the browser demo](https://marikamatala.github.io/access-subtitle-qa-toolkit/)
- [Roadmap](docs/ROADMAP.md)
- [Inclusive accessibility test plan](docs/ACCESSIBILITY_TEST_PLAN.md)
- [Accessibility, usability and inclusion reference library (EN/FI)](docs/REFERENCE_LIBRARY.md)
- [International accessibility laws and standards comparison (EN/FI)](docs/INTERNATIONAL_COMPARISON.md)
- [Inclusive service design and equality (EN/FI)](docs/INCLUSIVE_SERVICE_DESIGN.md)
- [Usability and inclusive UI design (EN/FI)](docs/USABILITY_AND_UI.md)
- [Accessibility testing toolkit (EN/FI)](docs/TESTING_TOOLKIT.md)
- [User interface test plan](docs/UI_TEST_PLAN.md)
- [Accessibility regression testing](tests/ACCESSIBILITY_TESTING.md)
- [Security policy](SECURITY.md)
- [Sources and references](SOURCES.md)
- [Accessibility Auditor](accessibility-auditor/README.md)
- [Subtitle Toolkit](subtitle-toolkit/README.md)
- [Database](database/README.md)

---

# Suomeksi

Access & Subtitle QA Toolkit on avoimen lähdekoodin projekti, jolla tarkistetaan verkkosivujen saavutettavuutta ja tekstitystiedostojen teknistä laatua.

Projekti sisältää kaksi erillistä työkalua:
- **Accessibility Auditor** tarkistaa HTML-sisällöstä yleisiä saavutettavuusongelmia.
- **Subtitle Toolkit** tarkistaa SRT- ja WebVTT-tekstitystiedostojen rakennetta ja ajoituksia.
- **SQL-tietokanta** mahdollistaa myöhemmin tarkistushistorian ja tulosten tallentamisen.

Saavutettavuuden tavoitteena on WCAG 2.2 AA. Testauksessa huomioidaan muun muassa sokeus, heikkonäköisyys ja silmäsairaudet, värinäön poikkeamat, lukivaikeus, kognitiiviset haasteet, motoriset rajoitteet sekä ruudunlukijoiden ja muiden avustavien teknologioiden käyttö.

Testaus yhdistää automaattiset tarkistukset ja manuaalisen arvioinnin. Selainkäyttöliittymän ensimmäinen selainpohjainen demo on julkaistu. Käyttöliittymätestien suunnitelma on valmis, mutta Playwright-automaatiotestit sekä ruudunlukija- ja muut manuaaliset testit on vielä kytkettävä toteutettuun käyttöliittymään.

Automaattinen tarkistus auttaa löytämään ongelmia, mutta se ei yksin todista verkkosivun olevan täysin saavutettava tai WCAG-standardin mukainen.


---

## Privacy, copyright and reuse | Tietosuoja, tekijänoikeudet ja käyttö

- [Privacy and data handling / Tietosuoja ja tietojen käsittely](PRIVACY.md)
- [Copyright and permitted use / Tekijänoikeudet ja materiaalin käyttö](COPYRIGHT.md)

These documents describe this repository and its current project boundaries. They are informational notices, not general contract terms. / Nämä dokumentit kuvaavat tämän repositorion ja projektin nykyisiä toimintarajoja. Ne ovat informatiivisia selosteita, eivät yleisiä sopimusehtoja.
