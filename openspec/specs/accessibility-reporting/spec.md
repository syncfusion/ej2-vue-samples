# Accessibility Scanning and Reporting

## Overview

The shared accessibility module runs axe-core against the active sample page and opens
the results in a separate report window. Per-sample metadata can tune rules, exclusions,
and ignored failures. The module is an on-demand exported utility; invocation controls
outside the inspected common and representative sample code were not verified.

## Goals

- Run a repeatable automated accessibility scan against a sample or document.
- Apply sample-specific scan settings and ignore known selector/rule combinations.
- Present pass and violation information in a separate, paginated report.

## Input Sources

- The active URL hash supplies theme, sample-area, and sample identifiers.
- `src/<sample-area>/sample.json` may supply accessibility metadata for a sample.
- The current document provides the scan target and selector tree.
- The bundled `src/common/accessibility/axe.min.js` provides axe-core.
- A report window loads Syncfusion theme and grid assets from a CDN.

## Exclusions

- This scanner is not a complete manual WCAG audit.
- Server-side accessibility behavior and browser automation are not defined here.
- Accessibility metadata outside the inspected sample example was not examined.
- No automatic route-change or build-time invocation was found in inspected files.

## Components

- `loadAxeScript` resolves immediately if `window.axe` already exists.
- Otherwise it injects a script element for the bundled axe asset.
- `loadSampleAccessibilityConfig` fetches the current sample's JSON metadata.
- `filterIgnoredViolations` removes configured rule/selector matches.
- `runAxeReport` executes the scan and constructs the report window.

## Workflow

```text
invoke report
     |
     v
load axe and sample settings
     |
     v
scan .sb-demo-section or document
     |
     v
apply exclusions, rules, and ignore selectors
     |
     v
open report window or alert if blocked
```

## Processing Logic

- Hash segments are interpreted as theme, sample area, and sample URL.
- A trailing `.html` suffix is removed from the sample identifier.
- Missing identifiers or missing accessibility metadata result in default empty settings.
- Theme-specific ignored selectors override base-theme selectors after removing `-dark`.
- The scan target is `.sb-demo-section` when present, otherwise the document.
- `exclude` and `rules` are passed from sample metadata when available.
- axe is configured to run tags `wcag2a`, `wcag2aa`, `wcag2aaa`, and `section508`.
- Ignore entries match both an axe rule identifier and a selector.
- A node is removed from a matching violation when it equals, or is contained within, an
  element matched by the ignored selector.
- The report includes pass and violation rows; inapplicable rules contribute to the
  displayed best-practice count.
- WCAG tags are mapped to A, AA, or AAA labels when recognized; unknown or absent tags
  display as `N/A`.
- The score is the rounded percentage of passes plus unique inapplicable rule IDs over
  passes, violations, and those unique inapplicable IDs.
- If all three groups are empty, the score defaults to 100.
- The grid uses paging with a page size of eight.

## Configuration and Report Details

- Accessibility settings are loaded from a relative `./src/<sample-area>/sample.json`
  URL derived from the current hash, not from route metadata.
- The theme override lookup selects the exact theme entry first and falls back to the
  theme name with a `-dark` suffix removed; the two ignore lists are not merged.
- The scanner requests axe with an empty preload asset list.
- The report's linked Syncfusion CSS and script use CDN version `34.2.2`.
- The WCAG label formatter recognizes a defined set of tags and uses pattern matching
  for other WCAG tags; unrecognized tags are omitted from the label.
- Inapplicable rules contribute to the score's numerator and denominator but are not
  included as rows in the displayed pass/fail grid.
- The report score is a summary heuristic and does not encode severity weighting.
- No results file, server upload, or persisted history is written by this module.
- A successful script load is followed by a separate check that `window.axe` exists;
  absence of that global is treated as a scan failure.

## Validation Rules

- The expected route hash shape must identify the sample area and sample URL.
- Accessibility settings must be valid JSON and use the expected `rules`, `exclude`,
  `ignore`, or `ignoreByTheme` structures.
- Ignore entries need a rule name and selector to affect matching violations.
- Selectors are evaluated against the current document at scan time.
- No schema validation for accessibility metadata was found.
- If an exact-theme ignore override is an empty array, it is still selected before a
  non-empty base-theme override because the lookup uses the exact entry first.

## Output Structure

- The result page is written into a newly opened browser window.
- It displays a status score, counts for passes/failures/best practices, and a grid with
  description, rule ID, WCAG mapping, node count, status, and element target.
- The report relies on CDN-hosted Syncfusion CSS and grid scripts.
- Scan results are not persisted by the inspected module.

## Dependencies

- Browser DOM, `window.open`, script loading, `fetch`, and axe-core.
- Sample JSON files served at `./src/<sample-area>/sample.json`.
- External Syncfusion CDN assets for report presentation.
- Browser permission to open a popup.

## Error Handling

- Failure to load axe rejects `loadAxeScript`; `runAxeReport` catches and alerts.
- Non-success sample metadata fetches return empty configuration without a warning.
- JSON parsing/configuration errors are warned and treated as empty configuration.
- A blocked report popup alerts the user and stops report rendering.
- Selector-query errors during ignore filtering are treated as non-matches.
- General scan failures are logged and surfaced through an alert.

## Success Criteria

- axe runs on the chosen sample content with configured exclusions and rules.
- Configured ignore selectors suppress only matching rule nodes.
- A report window shows the generated summary and paginated result grid when permitted.
- Missing optional configuration falls back to default scan settings.
- The report describes automated findings without claiming complete manual conformance.
