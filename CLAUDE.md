# Coding conventions

- Plain JavaScript ES modules for Node 20 or later. Use only Node built-ins; add no dependencies.
- Keep functions small and pure. Name things for what they do instead of adding comments.
- Every exported function in `src/` has tests in `test/`, run by `npm test` (`node --test`).
- Run `npm test` before you finish; `npm run build` must still copy `src/` to `dist/`.
- Never commit `dist/`, `build/` or `node_modules/`.
