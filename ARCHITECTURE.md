# Architecture overview

The toolkit contains two separate execution paths: a browser-based JavaScript demo and a PHP command-line accessibility auditor. Subtitle parsing and validation utilities support the browser workflow.

```mermaid
flowchart TD
  User["User selects or pastes input"] --> Browser["Browser demo<br/>index.html + app.js"]
  Browser --> A11y["Selected HTML accessibility checks"]
  Browser --> Subtitle["Subtitle checks"]
  Subtitle --> SRT["SRT parser"]
  Subtitle --> VTT["WebVTT parser"]
  Subtitle --> Overlap["Cue order, overlap and line checks"]
  Browser --> Report["On-screen / downloadable text report"]
  CLIUser["CLI user"] --> PHPCLI["PHP auditor<br/>accessibility-auditor/bin"]
  PHPCLI --> DOM["DOM + libxml parsing"]
  DOM --> Rules["Selected accessibility rules"]
  Rules --> JSON["JSON report"]
  Tests["Node / PHP / browser tests"] --> CI["GitHub Actions quality checks"]
  click Browser "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/app.js" "Open app.js" _blank
  click A11y "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/app.js" "Open app.js" _blank
  click Subtitle "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/app.js" "Open app.js" _blank
  click SRT "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/subtitle-srt.js" "Open subtitle-srt.js" _blank
  click VTT "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/subtitle-vtt.js" "Open subtitle-vtt.js" _blank
  click Overlap "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/subtitle-overlap.js" "Open subtitle-overlap.js" _blank
  click Report "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/app.js" "Open app.js" _blank
  click PHPCLI "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/accessibility-auditor/bin/audit.php" "Open accessibility-auditor/bin/audit.php" _blank
  click DOM "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/tree/main/accessibility-auditor/src/" "Open accessibility-auditor/src/" _blank
  click Rules "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/tree/main/accessibility-auditor/src/" "Open accessibility-auditor/src/" _blank
  click JSON "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/blob/main/accessibility-auditor/bin/audit.php" "Open accessibility-auditor/bin/audit.php" _blank
  click Tests "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/tree/main/tests/" "Open tests/" _blank
  click CI "https://github.com/MarikaMatala/access-subtitle-qa-toolkit/tree/main/.github/workflows/" "Open .github/workflows/" _blank
```

## Interactive diagram

Select a diagram node to open its corresponding source file, folder or project page in GitHub. Links open in a new tab.

## Component map

| Area | Responsibility |
|---|---|
| `index.html`, `styles.css`, `app.js` | Browser interface and client-side checks |
| `subtitle-srt.js`, `subtitle-vtt.js`, `subtitle-overlap.js`, `language-tag.js` | Subtitle formats, cue validation and language-tag helpers |
| `accessibility-auditor/` | Separate PHP CLI auditor, source and basic tests |
| `subtitle-toolkit/` | Subtitle toolkit documentation |
| `database/` | Data/storage design notes |
| `tests/` | Regression and browser-oriented checks |

## Data flow and privacy

- Browser-demo inputs are processed locally in the browser; reports are generated for the selected input.
- The PHP CLI reads the supplied HTML file and emits a JSON report without modifying the input.
- Do not use confidential or personal content in demonstrations.
- Automated checks cover selected issues only; they do not prove WCAG conformance or replace manual keyboard and screen-reader testing.

## Verification note

The browser demo and PHP CLI are independent paths. The diagram does not imply that the browser demo invokes the PHP auditor.
