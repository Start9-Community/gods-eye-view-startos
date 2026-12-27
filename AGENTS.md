# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **The application is the `gods-eye-view/` submodule and is never edited here.** Fixes go to <https://github.com/bilawalsidhu/gods-eye-view>; this repo moves the pin. A fix upstream hasn't taken goes in a `patches/` directory applied by the `Dockerfile`, never by copying source in.
- **Check `server/providers/` at every bump for a provider that registers only `configureServer`.** The package serves with `vite preview`, so such a provider works upstream and 404s here.
- **Don't let `.dockerignore` prune `gods-eye-view/scripts/`.** `server/` imports `scripts/pinokio-environment.mjs` and `scripts/google-server-key.mjs` at runtime.
- **Don't make the reverse-proxy gate optional.** It is the only authentication in front of the `/api/*` proxies that spend the user's API credit.
- **`GEV_ALLOWED_HOSTS` and `GEV_TRUSTED_PROXY_IPS` are daemon env, not `.env`.** `main.ts` sets them per interface address; `vite.config.js` fills `.env` only into `process.env` keys that are still unset, so a `.env` value for them is silently ignored.
