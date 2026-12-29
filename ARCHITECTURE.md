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
```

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
