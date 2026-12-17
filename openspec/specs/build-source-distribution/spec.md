# Build and Source Distribution

## Overview

The repository combines Vue CLI compilation with Gulp orchestration to prepare the
sample application and its distributable source tree. README instructions describe
several generation and style tasks; the local `gulpfile.js` invokes a sequence that
also relies on tasks supplied by an installed Syncfusion helper package.

## Goals

- Compile the Vue sample application with the repository's configured toolchain.
- Generate required route, locale, style, and sample assets before packaging.
- Copy source and static resources into locations used by the build and distribution.

## Input Sources

- `package.json` defines `serve`, `build`, `build-watch`, and CI publish scripts.
- `vue.config.js` configures Vue CLI/Webpack behavior.
- `gulpfile.js` coordinates generation, source copying, build, and shipping tasks.
- `config.json` lists sample metadata globs and related file sets.
- `src` contains application samples and shared resources; `src/common` is excluded
  from the `copy-source` task's initial component copy.

## Exclusions

- The implementation of helper-provided Gulp tasks is external to this repository.
- Individual sample compilation details are outside this shared build specification.
- Deployment infrastructure and storage behavior are not inferred from copy tasks.

## Components

- Vue CLI service compiles the Vue application.
- Gulp sequences preparation and packaging tasks.
- `copy-source` copies top-level source areas to `public/source`.
- `src-ship` copies selected repository paths into `dist`.
- `serve` builds and serves the `dist` directory on port 3000.

## Workflow

```text
install dependencies
        |
        v
Gulp preparation tasks
        |
        v
Vue CLI build
        |
        v
post-build processing and source shipping
        |
        v
dist output
```

## Processing Logic

- `npm run build` invokes Vue CLI with development mode and a 9 GB Node heap limit.
- The npm build script then runs `open-new-license`, `sitemap-generate`, and `src-ship`.
- The local Gulp `build` task runs locale and PDFium preparation, CDN rewriting,
  catalog combination, route generation, style shipping, sitemap generation, source
  copying, StackBlitz preparation, `npm run build`, and a publish task.
- README describes generation of routes, theme styles, source copies, scripts, styles,
  locale files, and sample lists as build stages.
- README's task descriptions are documentation; where a task's implementation is not
  in the local Gulp file, its exact behavior is not verified here.
- `copy-source` enumerates `src/*`, ignores the common directory, and copies each
  selected source area to the corresponding `public/source` location.
- `src-ship` copies `public`, root configuration JavaScript and JSON, `Syncfusion_License.js`,
  `newWindowSamples`, `src`, `samples`, the web manifest, and XML files to `dist`.
- `vue.config.js` enables runtime compilation and sets `publicPath` to `.`.
- Webpack disables performance hints and splits asynchronous chunks with vendor and
  default cache groups.
- `build-watch` runs Vue CLI build directly without the Gulp sequence.
- `serve` runs the Gulp build first, then serves `dist` at port 3000.

## Validation Rules

- Dependencies must be installed before invoking repository build scripts.
- Sample metadata and generated route inputs must be valid for their preparation tasks.
- Vue CLI compilation must complete before the npm build's subsequent Gulp tasks run.
- No independent test script or build-validation test suite is declared in `package.json`.
- The repository does not define a local manifest of every helper-provided task.
- The README's sequence and the local Gulp task sequence are not identical descriptions;
  use the task implementation for local ordering and treat README steps as guidance.
- `build-watch` is a direct Vue CLI build command despite its name; no watch flag is
  configured in that script.

## Output Structure

- Vue CLI writes its compiled output using the configured CLI defaults.
- Source copying stages sample sources beneath `public/source`.
- `src-ship` assembles selected files beneath `dist`.
- `serve` exposes the staged `dist` content on port 3000.
- Exact final contents depend on generated assets and externally registered tasks.

## Build Configuration

- TypeScript compilation is configured with strict checking, ES2015 modules, and an
  ES5 target in `tsconfig.json`.
- The TypeScript include pattern covers `src/**/*`.
- Babel uses the Vue CLI `@vue/app` preset.
- PostCSS enables Autoprefixer.
- `vue.config.js` sets `runtimeCompiler` to true for Vue templates that need runtime
  compilation.
- Webpack disables its performance-size hints in this project configuration.
- Async chunk splitting uses separate default-vendor and general cache groups.
- `npm run serve` starts Vue CLI's development server with a 9 GB Node heap limit.
- The npm package manifest does not declare a test script or a production-only build
  script among the inspected package scripts.

## Dependencies

- Node.js and npm.
- Vue 3, Vue CLI 5, Webpack 5, and TypeScript.
- Gulp 4 and the installed `@syncfusion/ej2-sample-helper-test` package.
- Syncfusion packages, themes, and sample data configured by the repository.

## Error Handling

- The npm build chain uses `&&`, so a failed Vue CLI build prevents later npm build steps.
- File-system and Gulp task errors are not locally transformed by `src-ship`.
- The CI pipeline catches build exceptions and invokes shared error/reporting behavior.
- Behavior of shared CI helpers and helper-provided Gulp tasks is not available here.

## Success Criteria

- Required preparation tasks complete before compilation and packaging.
- Build outputs include generated sample routes and configured assets.
- Source and static files are copied to their intended staging locations.
- The packaged `dist` tree is serveable by the configured local Gulp server.
- Any deployment or external task behavior remains clearly identified as delegated.
