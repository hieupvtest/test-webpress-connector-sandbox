# test-webpress-connector-sandbox

A tiny Node project for testing the coding flows of the WebPress Agent Connector with a local test build. It has no runtime dependencies (only `nanoid` as a devDependency) and holds no real data.

- `npm test` runs the tests in `test/` with `node --test`.
- `npm run build` copies `src/` to `dist/`.

Modules:

- `src/price.js`: totals with VAT and đồng formatting.
- `src/slug.js`: URL slugs from Vietnamese text.
