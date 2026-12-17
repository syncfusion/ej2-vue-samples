# Sample Catalog and Metadata

## Overview

The sample catalog describes the demos available in the repository and their grouping.
Catalog records are stored beside the samples as JSON, while shared ordering is held in
`src/common/sampleorder.json`. Gulp tasks use this metadata to assemble generated catalog
data consumed by the application build.

The inspected `src/button/sample.json` is representative evidence for the metadata shape.
Other sample directories were not inspected, so this specification does not assume every
record uses every optional field.

## Goals

- Describe samples consistently for catalog display and downstream build tasks.
- Organize sample collections into repository-level categories and a stable order.
- Preserve per-sample identifiers and display metadata through catalog generation.

## Input Sources

- `src/<sample-area>/sample.json` files provide collection and sample records.
- `src/common/sampleorder.json` maps category names to ordered collection names.
- `config.json` provides the `samplejson` glob used by catalog-combination tasks.
- `src/button/sample.json` demonstrates observed fields, not a normative complete schema.

## Exclusions

- Individual control behavior and sample-specific API usage are not catalog behavior.
- Application pages that render the generated catalog were outside the inspected scope.
- The catalog does not define the behavior of controls or samples.

## Components

- Collection metadata includes `name`, `directory`, `category`, and `samples`.
- Sample metadata observed includes `url`, `name`, `category`, and `ftName`.
- Optional sample fields observed include `api`, `description`, and `dir`.
- Build logic may also propagate `hideOnDevice` and sample-level accessibility settings.
- `gulpfile.js` contains ordering and enrichment logic for generated catalog records.

## Workflow

```text
sample.json files
        |
        v
configured samplejson glob
        |
        v
category and collection ordering
        |
        v
enriched catalog records
        |
        v
generated samplelist.ts
```

## Processing Logic

- The build reads the configured sample JSON files and combines their parsed values.
- A collection is matched by both its `name` and category to the ordering table.
- Collections are appended in the order specified for each catalog category.
- Each sample receives a generated `uid` based on its collection/sample traversal.
- A sample's explicit `dir` is retained; otherwise its collection directory is used.
- The sample's `parentId` is set from its collection identifier.
- `hideOnDevice` on a collection is copied to its samples when truthy.
- Sample categories receive an `order` value based on their first-seen order in a
  collection's sample list.
- Sample-level values are not normalized against a separately declared schema.
- The `api` field is present in the representative metadata, but the inspected
  combination code initializes the generated `apiList` as an empty object.

## Validation Rules

- The ordering table is expected to contain a matching collection name/category pair.
- Each collection is expected to have a `samples` array for downstream traversal.
- Individual samples are expected to contain a `url` for route generation.
- No explicit JSON schema or catalog validation routine was found in the inspected files.
- Missing or misspelled ordering entries are not reported through a catalog-specific
  validation message.
- Optional values such as `dir`, `api`, and descriptions are not required by observed
  combination logic.
- The inspected code does not normalize collection names, category names, or URLs before
  looking them up or passing them to downstream tasks.
- Consumers must not assume that descriptive API metadata is mirrored in `apiList`;
  the inspected generator initializes that export as an empty object.

## Output Structure

- Catalog combination writes `src/common/samplelist.ts`.
- The generated module exports `samplesList`, `apiList`, and `skipCommonChunk`.
- `samplesList` contains ordered collection records with enriched sample entries.
- `skipCommonChunk` is derived from `config.json`'s `cssComponent` setting.
- The generated search index is produced by a related task documented in the
  sample-routing-and-search specification.

## Ordering and Data Contract

- Category order is determined by the order of keys in the shared ordering JSON.
- Within a category, collection order follows the array of collection names.
- A source collection not present in the ordering table is not appended by the observed
  ordered combination loop.
- A name/category mismatch does not produce a catalog-specific warning.
- The representative sample metadata includes API names and property names as descriptive
  data; it does not define executable component bindings.
- Human-readable `description` values may contain markup, as shown by the registered
  sample metadata.
- Route generation and search indexing depend on catalog fields but are specified
  separately to keep metadata ownership distinct from generated navigation.

## Dependencies

- Gulp 4 task execution.
- Node.js file and JSON APIs.
- `gulp-jsoncombine` for combining configured sample JSON inputs.
- The repository's `config.json` and `sampleorder.json`.
- Additional gulp tasks are registered by `@syncfusion/ej2-sample-helper-test`; their
  implementation is not included in the inspected repository files.

## Error Handling

- JSON parse and file-system errors in catalog generation are not locally recovered.
- A collection that cannot be found for an ordered name/category pair can fail when
  later code assigns properties to the missing record.
- No user-facing catalog error handling was found in the inspected files.
- Build-level handling is delegated to the Gulp runner and CI integration.

## Success Criteria

- Configured collection metadata is included in the requested category order.
- Samples retain explicit directory overrides and receive a fallback directory.
- Generated identifiers and parent identifiers are present for downstream use.
- Generated catalog output is available to route and search-index generation.
- Any unsupported or absent metadata behavior remains documented as unverified rather
  than inferred from one representative sample.
