# Mastra reasoning model memory repro

## Expected vs actual

- Expected: The second `agent.generate(...)` call should succeed and reuse memory, even if the first response includes a reasoning part.
- Actual: The second call fails with:
  `Item 'rs_...' of type 'reasoning' was provided without its required following item.`

## Steps to reproduce

1) Install dependencies:
   ```bash
   npm install
   ```
2) Build (not required for repro, but included for completeness):
   ```bash
   npm run build
   ```
3) Run the repro (requires `OPENAI_API_KEY` in `.env`):
   ```bash
   npm run repro
   ```

## Command that triggers the error

- `npm run repro`
  - This runs `tsx --env-file=.env src/repro.ts`
  - The second `agent.generate(...)` call triggers the error.

## Environment

- Node: v24.9.0
- Package manager: npm 11.6.0
- OS: Linux 6.6.87.2-microsoft-standard-WSL2 (x86_64)
