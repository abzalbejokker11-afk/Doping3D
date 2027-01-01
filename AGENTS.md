# Doping3D — agent workflow

These repository instructions complement `README.md`, `tools/README.md` and the existing release/privacy guidance. Follow their applicable checks; do not replace them.

## Keep work small

- One task and one working agent by default. Define the requested outcome and touch only necessary files. Parallelize only when tasks are independent and clearly benefit; do not redo a completed audit or add unrelated fixes.
- Start with the current Git ref and changed files. Search for the relevant symbol or path first; read targeted sections rather than the entire site, generated RxNorm index, catalogue, or audio files. Parse large data programmatically when necessary. Reuse verified findings after confirming the source/ref is unchanged.
- Keep a short checkpoint when pausing: goal, branch/commit, changed files, tests and remaining blockers/next step. Resume from that checkpoint rather than repeating discovery. Give concise updates after meaningful progress, not every command.
- Prefer targeted tests while developing (e.g. `node tools/test-drug-search.cjs` for drug search; add focused regressions for new bugs). Run the applicable existing full release/CI checks before proposing a runtime release. For docs-only changes, verify the changed Markdown and diff; do not regenerate runtime assets unnecessarily.

## Preserve safety and release integrity

- For drug rules, verify the applicable year and primary WADA source; follow the current official download from the [Prohibited List](https://www.wada-ama.org/en/prohibited-list) page. RxNorm and fuzzy names do not prove composition or a WADA status; if unverified, say so. Check Uzbek and Russian results, relevant route/dose conditions and unknown cases.
- Keep consent/privacy and secrets handling intact. For changed runtime assets, follow `tools/README.md` for versions, SRI/CSP, service worker/cache and release tests. Use a focused non-production branch/PR. Do not merge, deploy, alter settings, or post externally without explicit approval for that scope. Report what was not tested.

## Operator choices (not account settings)

Use Standard speed and Sol with Low–Medium reasoning for routine tasks when those options are available; reserve Astra or higher reasoning for genuinely complex or safety-critical work. Choose only the effort the task needs. These are recommendations for the operator; this file cannot change the account plan, quota or model settings.
