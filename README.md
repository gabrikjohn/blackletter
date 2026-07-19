# Blackletter — Law by its Roots

A free vocabulary app that teaches difficult and obscure legal terminology — law school, courtrooms, court documents — by building each word from its Latin, Greek, and Law-French roots. Sibling app to [Rootstock](https://github.com/gabrikjohn/rootstock), sharing its engine.

## How it works

- **24 Gates** — themed root families (jus/jur, lex/leg, dict, culpa, …) each teaching ~10 words built from those roots.
- **Temper & Seal** — a studied gate tempers overnight, then you seal it by producing the words from memory.
- **Review Docket** — spaced repetition (Leitner intervals).
- **The Bar** — a 50-question final exam over the full curriculum.
- **Drill Hall** — post-Bar adaptive practice over ~80 advanced terms (replevin, laches, certiorari, …).

All progress is stored locally in the browser (`localStorage`); there are no accounts and no tracking.

## Development

Static site, no build step. The app lives in `public/`; curriculum data is in `public/gates.js`, `depth.js`, `drill.js`, `ipa.js`.

```sh
npx wrangler dev        # local preview
node tools/validate.mjs # content-invariant checks
```

## Deploy

Deployed to Cloudflare Workers (static assets):

```sh
npx wrangler deploy
```
