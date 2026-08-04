# Blackletter — Law by its Roots

A free vocabulary app that teaches difficult and obscure legal terminology — law school, courtrooms, court documents — by building each word from its Latin, Greek, and Law-French roots. Sibling app to [Rootstock](https://github.com/gabrikjohn/rootstock), sharing its engine.

## How it works

- **24 Gates** — themed root families (jus/jur, lex/leg, dict, culpa, …) each teaching ~10 words built from those roots.
- **Temper & Seal** — a studied gate tempers overnight, then you seal it by producing the words from memory.
- **Review Docket** — spaced repetition (Leitner intervals).
- **The Bar** — a 50-question final exam over the full curriculum.
- **Drill Hall** — post-Bar adaptive practice over ~80 advanced terms (replevin, laches, certiorari, …).

All progress is stored locally in the browser (`localStorage`); there are no accounts and no tracking.

## The Casebook

A parallel track where the unit of learning is the **rule**, not the word — because
1L exams award points per element, not per definition. Currently one course (Torts):
52 doctrines with their elements, the fact-triggers that raise them, jurisdictional
splits, and the leading case.

It runs on the same spaced-repetition engine as the gates, and retrieval depth
escalates with the Leitner box:

| Box | Mode | What you do |
|---|---|---|
| 0 | **Spot the issue** | Read facts, name the doctrine they raise |
| 1 | **Elements** | Pick the real elements out of a mixed list |
| 2 | **Elements, cold** | Produce the rule from memory, self-scored |
| 3 | **Application** | Argue one contested element both ways against a rubric |

Boxes 2 and 3 are self-scored against an explicit rubric — there is no grader here,
and scoring your own answer against the model is itself the exercise. A doctrine is
promoted only when the mode drilled was at least as deep as the box it already sits
in, so browsing the easy mode cannot walk a rule up to application depth.

Snippets marked `neg:true` show facts where the doctrine *fails*. They never appear
as spotting items; they surface on the reference card under "Where it fails."

## Development

Static site, no build step. The app lives in `public/`; curriculum data is in
`public/gates.js`, `depth.js`, `drill.js`, `ipa.js`, and `doctrines.js`.

```sh
npx wrangler dev        # local preview
node tools/validate.mjs # content-invariant checks
```

## Deploy

Deployed to Cloudflare Workers (static assets):

```sh
npx wrangler deploy
```
