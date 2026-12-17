# Release and Site Metadata Integration

## Overview

The repository contains release-oriented processing for sample HTML, canonical URLs,
sitemaps, and CI publishing. The local code modifies files under `newWindowSamples`,
while the Jenkins pipeline delegates installation and publishing to a shared Groovy
library. This specification documents repository-visible integration points, not the
remote publishing service.

## Goals

- Prepare standalone sample pages with the expected host-dependent metadata.
- Generate sitemap-related output as part of the build.
- Provide CI stages that build and hand off the result to shared publishing logic.
- Keep canonical destinations configurable for overview-style pages.

## Input Sources

- `newWindowSamples/**/**/index.html` supplies standalone sample pages.
- `canonical-urls.json` maps sample-area keys to canonical overview URLs.
- `package.json` build and CI scripts invoke Gulp tasks.
- `Jenkinsfile` defines checkout, build, protected-branch, and publish stages.
- `manifest.Webmanifest` declares application metadata and a service-worker location.

## Exclusions

- The implementation of the external sitemap task and publishing service is not local.
- The service-worker file and deployed host configuration were not inspected.
- Search-engine indexing behavior after publication is outside repository evidence.

## Components

- `open-new-license` rewrites standalone sample HTML and canonical tags.
- `CDN-changes` optionally pins a CDN URL using installed helper configuration.
- `canonical-urls.json` supplies canonical destinations for overview pages.
- The sitemap task is documented in README and invoked by local build scripts.
- Jenkins loads `src/shared.groovy` from an external repository for CI operations.

## Workflow

```text
sample HTML + canonical map
          |
          v
host tags, links, canonical processing
          |
          v
Gulp build and sitemap task
          |
          v
Jenkins build stage --> shared publish stage
```

## Processing Logic

- `open-new-license` scans nested `newWindowSamples` index files.
- It injects Google Tag Manager script content into each file.
- The injected loader runs only when `location.hostname` is exactly
  `ej2.syncfusion.com`.
- A GTM noscript block is inserted or replaced depending on whether the expected block
  already exists.
- Product URLs using the older Vue products path are rewritten to the current
  Vue-components path.
- Canonical mapping is read from `canonical-urls.json` when the file exists.
- Default, overview, and `*-overview` samples use the map entry keyed by their sample
  area.
- Other sample pages receive a self-referencing Vue demo canonical URL.
- Existing canonical tags are removed before a selected canonical link is inserted
  before `</head>`.
- `CDN-changes` rewrites a matching EJ2 CDN URL only when the installed helper's
  `config.json` exists and provides a release version.
- README says the sitemap task combines component samples for indexing; the task
  implementation is not present in the inspected `gulpfile.js`.
- Jenkins checks out the project, installs dependencies through shared logic, runs
  `gulp build`, optionally runs protected-branch build steps, then calls shared publish.
- The manifest declares a `/racer/` scope, fullscreen display, an `index.html` start
  URL, and a service-worker URL of `sw.js`.
- The manifest names a related Play application and reuses the repository favicon for
  two icon sizes.
- The CI node label is `EJ2Angularlatest`, despite this repository being the Vue samples
  project; the label is observed configuration, not a platform requirement inferred
  from source.
- Commit-status updates are performed through the externally loaded shared library.
- A protected-branch check gates the additional build-and-ship stage; regular branches
  proceed from the main build to shared publishing.

## Validation Rules

- Canonical mapping keys must match the sample-area directory names used by the task.
- Sample HTML must include the expected head/body markers for string replacements.
- Canonical links are emitted only when a mapped or generated canonical URL is available.
- The code does not validate that canonical destinations resolve successfully.
- A sitemap's exact XML contents and validation rules are delegated to the helper task.
- The manifest's service-worker path is only declared in the inspected root file; its
  implementation and registration are not verified.
- The local pipeline does not verify that Google Tag Manager or CDN endpoints respond.

## Output Structure

- Modified standalone page HTML remains in `newWindowSamples`.
- Canonical links are embedded in page `<head>` elements.
- Sitemap output is described as `sitemap-demos.xml`.
- Build and publish output locations are determined by the build/source-distribution
  workflow and shared CI publishing implementation.
- The manifest is copied into distribution by the local `src-ship` task.

## Dependencies

- Gulp, Node.js filesystem APIs, and local canonical mapping JSON.
- `@syncfusion/ej2-sample-helper-test` for several build and publishing tasks.
- Jenkins, external `ej2-groovy-scripts`, and configured CI credentials.
- Remote GTM, Syncfusion CDN, and search-engine consumers.

## Error Handling

- A malformed canonical map is caught, logged as a warning, and treated as an empty map.
- A missing canonical map also results in no overview canonical being selected.
- File read/write errors during HTML rewriting are not locally caught.
- CDN rewriting is skipped when helper configuration is absent.
- Jenkins catches pipeline exceptions, calls shared error handling, sends a failure
  report, and updates commit status through shared logic.

## Success Criteria

- Standalone sample pages receive the host-gated analytics block and appropriate
  canonical metadata.
- Sitemap generation is invoked by the documented build path.
- CI runs the repository build before delegating publication.
- Protected-branch-only work remains conditional as implemented in Jenkins.
- All remote publishing details are attributed to external CI tooling, not assumed.
