# Sample Routing and Search

## Overview

Sample routes and the search index are generated from the repository's sample metadata.
The visible route generator creates Vue imports and route records, while the catalog
combination logic creates an Elasticlunr index over sample names and collection names.
This specification covers those generated artifacts, not the application UI that
consumes them.

## Goals

- Give each declared sample a theme-qualified route.
- Preserve sample and collection labels in route metadata.
- Generate a compact text-search index with stable sample references.

## Input Sources

- `src/**/sample.json` files provide collection and sample information.
- A sample may provide an explicit `dir`; otherwise the collection directory is used.
- `src/common/sampleorder.json` controls collection ordering before index generation.
- The application root route is configured to redirect to a grid overview route.

## Exclusions

- Router initialization, history mode, navigation guards, and route rendering were not
  inspected because the application shell is outside the permitted source scope.
- Search input, ranking display, and user-facing result filtering were not verified.
- The generated search index's live runtime loading was not found in inspected files.

## Components

- `generate-routes` builds imports and route records in `src/router.config.ts`.
- `combine-samplelist` enriches sample records and emits `src/common/search-index.json`.
- Elasticlunr is configured with `component` and `name` fields and `uid` as its reference.
- `config.json` supplies the `samplejson` file glob used when combining sample records.

## Workflow

```text
sample metadata
      |
      +--> generate-routes --> router.config.ts
      |
      +--> combine-samplelist --> enriched records --> search-index.json
```

## Processing Logic

- Route generation scans sample JSON files below `src`.
- It excludes `src/ai-*` folders except the explicitly allowed standalone/unified
  directories in the task's regular-expression filter.
- Each sample route uses its own `dir` when present, otherwise the parent collection
  directory.
- The route path is `/:theme/<directory>/<url>.html`.
- Route metadata includes collection name, sample name, and sample category.
- Generated imports reference the corresponding `.vue` file below `src`.
- The route generator adds a root redirect to `/tailwind3/grid/grid-overview`.
- Component and sample names are transformed to form local import identifiers; no
  collision-detection step is present in the inspected generator.
- For search indexing, stop words are cleared before constructing the Elasticlunr index.
- Each sample document receives its collection name as `component`.
- Each document receives its collection's `directory` as `dir` when no sample override
  exists, plus `parentId` and a `uid`.
- Collection-level `hideOnDevice` is propagated to samples when truthy.
- The final index is serialized from Elasticlunr's `toJSON()` result.

## Validation Rules

- A routeable sample is expected to provide a usable URL and a corresponding Vue file.
- `sample.json` must be parseable JSON and have a `samples` collection.
- Directory overrides must resolve to real paths for the generated import to compile.
- The inspected code does not validate duplicate route paths or import identifiers.
- The search index uses the generated `uid` as its reference; uniqueness is assumed by
  the generator and is not checked explicitly.
- Excluded AI-folder behavior is based on the exact directory filter in the Gulp task;
  additional directory naming conventions are not inferred.
- The consumer's theme fallback and the treatment of stale generated files are not
  defined by the inspected route/index generation code.

## Output Structure

- `src/router.config.ts` contains generated imports and the route array.
- Each route has a path, imported component, and `meta` record.
- `src/common/search-index.json` contains the serialized Elasticlunr index.
- Search documents are indexed only by the `component` and `name` fields.
- The exact result shape and consumer-side handling depend on Elasticlunr and application
  code outside the inspected scope.

## Route and Index Constraints

- The theme segment is part of every generated sample route; theme selection behavior
  is handled by code outside the inspected files.
- The URL suffix `.html` is part of the generated path even though the imported module
  is a `.vue` file.
- Import paths are derived from metadata strings rather than checked against the file
  system before writing the router configuration.
- Spaces and hyphens are removed from collection names when forming import identifiers;
  hyphens are removed from sample URL identifiers.
- This transformation does not guarantee unique identifiers when different names
  normalize to the same string.
- The root redirect is a literal configured path, not derived from catalog ordering.
- Search metadata includes `hideOnDevice`, but no device-specific filtering behavior
  was visible in the inspected generator.
- Route metadata does not include every catalog field; only collection, sample, and
  category names are explicitly written to `meta`.
- Search documents are built from the enriched records, so their available fields can
  exceed the two fields used for text matching.
- No empty-query, typo-tolerance, or relevance threshold behavior is defined here.

## Dependencies

- Gulp and Node.js file access.
- Elasticlunr for index construction.
- `gulp-jsoncombine` for reading configured catalog source files.
- Vue single-file component paths derived from sample metadata.
- Repository-installed sample helper tasks may add build operations not declared in the
  local `gulpfile.js`.

## Error Handling

- JSON parse, missing input, missing Vue import, and write errors are not converted into
  route-specific diagnostics by the inspected task.
- A missing metadata match during catalog combination can cause a runtime exception.
- No fallback search index is created when generation fails.
- Failure reporting beyond the local task is handled by the build/CI runner.

## Success Criteria

- Every included sample yields a route record with the declared route metadata.
- Explicit directory overrides are honored consistently by route and index generation.
- The search index can resolve its documents by generated `uid`.
- Excluded AI sample folders follow the task's configured exception list.
- Runtime navigation and search UX are not claimed without inspecting their consumers.
