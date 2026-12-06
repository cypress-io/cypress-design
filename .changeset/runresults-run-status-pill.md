---
'@cypress-design/react-runresults': minor
---

`RunResults` can show a run-status pill ahead of the test counts. Pass `runStatus` with the run's `buildNumber` and `status`, plus an optional `branch`, `href` for linking `#N`, and `variant: 'link'` for a status-colored hover border. `passed`, `failed`, `skipped`, and `pending` now default to `0`, so you can render the run-status pill on its own. The package also exports the `RunStatusConfig` and `RunStatusKey` types.
