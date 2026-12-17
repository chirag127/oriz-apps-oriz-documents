# Oriz Documents

Free document tools that run in the browser on `oriz.in`. Files never leave the device.

- `/pdf/`: 19 PDF tools (merge, split, sign, fill forms, redact, OCR to fields, summary and more).
- `/invoice/`: a GST invoice generator (GSTIN check, HSN/SAC lookup, UPI QR).
- `/resume/`: an ATS resume builder (keyword match, bullet rewrite, cover letter).

## Where this repo lives

- Repository: `chirag127/oriz-documents`.
- It is a Git submodule of the `oriz-apps` umbrella, at `apps/oriz-documents`.
- Commit and push here first, then bump the pointer in `oriz-apps`.

## Commands

Use pnpm 12 and Node 22.14 or newer.

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm test:e2e
```

See `AGENTS.md` and `okf/index.md` for the architecture, the rules and the decisions.

## License

AGPL-3.0-or-later
