# Access & Subtitle QA Toolkit — Roadmap

**Last reviewed:** 2026-12-28  
**Project type:** Portfolio and learning toolkit with a browser demo and a separate PHP CLI module.

## Purpose

The toolkit explores repeatable checks for selected HTML accessibility issues and subtitle-file structure. It is designed to make common checks easier to run and explain, not to replace a full accessibility audit or professional quality-assurance process.

## Current implementation

| Component | Current state | Why it matters |
|---|---|---|
| Browser demo | Client-side HTML, CSS and JavaScript demo | Lets visitors try supported checks without installing the CLI tools. |
| HTML checks | Selected checks for document title/language, image alternatives, heading order and form labels/names | Highlights common issues that can be reviewed and fixed. |
| Subtitle checks | SRT and WebVTT structure, timestamps, cue order, overlaps, empty cues and long lines | Supports basic technical subtitle validation. |
| PHP auditor | Separate command-line accessibility auditor with basic regression tests | Demonstrates a command-line workflow distinct from the browser demo. |
| Language | Finnish and English interface content | Makes the tool usable by a broader audience and demonstrates bilingual UI work. |
| Quality | GitHub Actions, syntax checks, selected regression and browser/accessibility tests | Helps catch regressions while keeping the limits of automation explicit. |

## Milestones and decisions

| Review date | Milestone or decision | Why / outcome |
|---|---|---|
| 2026-12-28 | Reviewed the division between browser demo and PHP CLI auditor | Prevents the browser demo from being mistaken for the full command-line implementation. |
| 2026-12-28 | Clarified that automated accessibility findings are indicative | A scan cannot establish complete WCAG conformance or replace manual testing. |
| 2026-12-28 | Documented supported components without listing unimplemented modules as delivered features | Keeps the public project description accurate. |

Dates indicate the current documentation review, not the original implementation date of every component.

## Potential future directions

1. **Regression fixtures:** expand representative valid, malformed and boundary-case HTML/SRT/WebVTT samples.
2. **Parser robustness:** test unusual timestamps, encodings, line endings and large input files.
3. **Report clarity:** explain each finding, its location, severity or priority where appropriate, and how a user can verify a fix.
4. **Accessibility review:** manually test keyboard navigation, focus visibility, labels, contrast and screen-reader-oriented output.
5. **Documentation:** keep a clear mapping between automated checks, known limitations and manual review requirements.
6. **Release packaging:** consider a tagged CLI release once supported behaviour and installation instructions are stable.

## Limitations

The browser demo is not a complete WCAG audit. Automated checks cannot assess every semantic, contextual or assistive-technology issue. The PHP CLI auditor is a separate module. A production Java subtitle engine and SQL/SQLite storage are not represented as implemented features.
