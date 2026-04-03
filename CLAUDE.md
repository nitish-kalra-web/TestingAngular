# Angular RealWorld Example App

## Commands

```bash
bun run setup         # Init submodules + install deps (run after clone or after realworld submodule update)
bun run env:sync      # Apply `.angular/.env` → `src/app/core/config/from-env.generated.ts` (also runs before start/build)
bun run start         # Dev server at localhost:4200
bun run test          # Unit tests (Vitest)
bun run format        # Format code with Prettier
bun run format:check  # Check formatting without writing
```

## Code Style

- Run `bun run format` before presenting code to the user.

## Debug Interface

The RealWorld spec describes `window.__conduit_debug__` for automation; see `realworld/specs/e2e/helpers/debug.ts` in the submodule for reference helpers.
