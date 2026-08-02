# Blackletter — Audit

**Question asked:** Is this practical and pedagogically sound for crushing 1L and becoming a
better lawyer, or is it a polished gimmick needing serious rework?

**Verdict:** Not a gimmick — a genuinely well-built etymology trainer wearing law-school
clothes it hasn't earned. The learning science is real and better than most commercial
vocabulary apps. The curriculum, however, is shaped by Latin roots rather than by what 1L
grades, and it teaches glosses rather than rules. It solves a real but small 1L problem (the
first six weeks of not knowing what the words mean) and does not touch the problem 1L is
actually graded on.

---

## What was audited

| Artifact | Size |
|---|---|
| `public/gates.js` | 24 gates · 240 words · 18 confusable pairs · 87 inference words |
| `public/depth.js` | 240 scene vignettes + etymology notes |
| `public/drill.js` | 78 advanced words with IRT difficulty parameters |
| `public/ipa.js` | 405 IPA transcriptions |
| `public/index.html` | ~1,600 lines of engine (SRS, trials, Bar, adaptive drill) |
| `tools/validate.mjs` | Content-invariant checker — **passes clean** |

Total curriculum: **405 words.**

---

## What is genuinely good

**1. Morphological decomposition is a legitimate, transferable method.**
The `INFER` mode — present an unseen word, require the learner to derive its meaning from
roots already sealed — is the best idea in the app. Reading `nolle prosequi` or `quo warranto`
cold off a nineteenth-century opinion is a real skill, and this is a real way to build it.
The gating logic is careful about it too (`inferPick` requires the enabling gate *sealed*, not
merely reached, so inference is deduction rather than guessing — the code comments show this
was a deliberate fix).

**2. The retrieval engineering is better than most paid apps.**
- Retrieval depth escalates with Leitner box: recognize → identify in a scene → type in a
  scene → assemble from morphemes (`index.html:785`).
- Leitner intervals 2/5/12/30 days; a lapse resets the box to 0 and requeues the item within
  the session.
- Misses are requeued *plus a penalty rep* — a desirable difficulty, not a mercy.
- Review injections into Trial II are affinity-scored by shared root stock, so interleaving
  produces contrast rather than random repetition (`index.html:989-993`).
- 18 confusable pairs train discrimination on near-twins (malfeasance/misfeasance,
  complacent/complaisant) — precisely where vocabulary apps normally fail.
- The overnight "temper" gate is defensible: sleep-dependent consolidation is real.
- The Drill Hall runs an actual Elo/IRT loop (`theta`, per-item `b`, adaptive selection).

**3. Content craft is high.**
Every word carries morphology, IPA, pronunciation, definition, usage sentence, three
*discriminating* distractors (not filler), a concrete scene, an etymology note, and kin. The
prose is good. The invariant checker enforces all of it, including that a vignette never
contains its own answer.

**4. Zero friction.** Static site, offline-capable, no account, no tracking, ~10 min/day.

---

## Where it fails the stated goal

### 1. The curriculum's shape is set by etymology, not by the exam

Words enter the curriculum because they grow from one of 24 root families — not because a 1L
will be tested on them. Measured against a list of 73 core 1L doctrinal terms:

**65 of 73 are absent from all 405 words.**

Missing: consideration, promissory estoppel, negligence, duty, breach, proximate cause,
damages, mens rea, actus reus, hearsay, standing, ripeness, summary judgment, holding,
precedent, injunction, specific performance, offer, acceptance, unconscionable, fee simple,
remainder, easement, covenant, bailment, foreseeable, reliance, rescission, indemnity,
respondeat superior, strict liability, nuisance, trespass, conversion, defamation, battery,
assault, larceny, burglary, felony, misdemeanor, conspiracy, due process, equal protection,
preemption, discovery, deposition, joinder, class action, removal, directed verdict…

The eight that *are* present (assumpsit, seisin, subrogation, novation, privity, scienter,
remittitur, waiver) are mostly the rarer ones — which is the tell. The selection principle is
"interesting Latin root," not "exam yield." *Consideration* — the single most-tested word in
1L Contracts — is absent because `considerare` isn't one of the 24 families.

**Composition of the 240 gate words, by 1L usefulness:**

| Category | Count | Share |
|---|---|---|
| Operative legal terms a 1L meets in casebooks/exams | ~137 | ~57% |
| Legal-historical / archaic / niche practice | ~30 | ~13% |
| General Latinate vocabulary, not legal terms | ~73 | ~30% |

Gate XXI (givers/receivers: mortgagor/mortgagee, bailor/bailee…) is 10/10 useful. Gates XXII
and XXIV are 9/10 and 8/10. Those three gates are excellent and worth the price of admission.

Gate XXIII ("The Greek Bench": autonomy, heteronomy, antinomy, antinomian, anomie,
plutocracy, kleptocracy, bureaucracy, syndicate, theodicy) contains **zero** operative legal
terms. Gate XII contains one (*acquit*). Roughly a third of study hours go to words like
*complaisant*, *obsequious*, *disquisition*, *querulous*, *theodicy*, *beneficence*.

### 2. It teaches glosses, not rules — and 1L grades rules

The definitions are accurate. They are also element-free, and elements are what earn points.

| Term | What the app teaches | What the exam requires |
|---|---|---|
| res ipsa loquitur | "negligence inferred because such accidents don't happen without it" | (1) event doesn't ordinarily occur absent negligence, (2) instrumentality in defendant's exclusive control, (3) not due to plaintiff |
| estoppel | "the bar that stops a party from denying what he led another to rely on" | three distinct doctrines — equitable, promissory (Rest. §90: promise + foreseeable reliance + actual reliance + injustice), collateral (issue preclusion) — collapsed into one root gloss; "promissory estoppel" appears only as an inert `kin` string |
| res judicata | "a matter finally decided, closed to relitigation" | same claim/transaction, final judgment on the merits, same parties or privies — and the claim/issue preclusion distinction, a standard exam trap |
| adverse (possession) | "turned against — opposed in interest" | actual, open and notorious, exclusive, hostile, continuous for the statutory period |

A student who has sealed all 24 gates recognizes every one of these words and can still fail
every question about them. Recognition is a prerequisite for the work, not the work.

### 3. No mode in the app touches the skill 1L is graded on

Every assessment mode — `REC`, `REV`, `VIG`, `PROD`, `COMPOSE`, `PAIR`, `INFER`, `ROOTQ` — is
definition recall or morphology. There is no fact pattern, no issue-spotting, no rule
application, no IRAC. The app cannot generate or measure the skill it implies in its framing.

### 4. Naming overstates what's delivered

- **"Blackletter"** in law means settled, well-established *doctrine*. The app teaches
  vocabulary. The name promises the thing the app most conspicuously lacks.
- **"The Bar"** is a 50-item vocabulary quiz — 45 to pass (90%), one attempt, 8-hour lockout
  on failure (`index.html:1310`). A 1L could reasonably read this as bar-exam-adjacent. It is
  not. The lockout is retention mechanics, not pedagogy.
- **"Settings & subscription"** (`index.html:744`) links to a settings page with no
  subscription anywhere in it, while onboarding says "Free, and complete." Copy bug.

### 5. One doctrinal error found

`depth.js` — **bona fide**:

> "He paid full price, recorded promptly, and had never heard of the earlier deed; the law
> lets his innocence beat her diligence."

This inverts recording-act logic. If the earlier grantee recorded, the later purchaser has
**constructive notice** and is therefore not a bona fide purchaser under any American
recording act — race, notice, or race-notice. Her diligence beats his innocence. A student who
internalizes this scene answers a first-year Property question wrong.

### 6. Archaic content presented as live practice

*Demurrer* is taught as a current pleading with no note that federal practice abolished it in
1938 (FRCP 7(c)) and that it survives mainly in California — the 12(b)(6) bridge a 1L actually
needs is absent. Same silence around *capias*, *quo warranto*, *coram nobis*, *mainprise*,
*advowson*, *wager of law*, *fealty*, *mortmain*, *distraint*. Excellent legal history;
mislabeled as legal vocabulary.

### 7. Progress durability

`localStorage` only, with a manual copy-paste backup code the user must remember to generate.
A cleared browser in November loses a semester of spaced-repetition scheduling. For a tool
whose whole value proposition is a months-long review schedule, this is the wrong risk
posture.

---

## Cost/benefit as it stands

Per gate: root drill (8–11 items) → 10 study cards → Trial I (~40 items) → overnight →
Trial II (~28 items, mostly typed production). Two sittings, roughly 15–25 minutes.

Across 24 gates plus the review docket (240 words × ~4 scheduled reps), realistic total
commitment is **12–20 hours spread over a semester**, with a hard floor of 24 days because of
the overnight temper gate.

As built, that is worth about **four hours in the August before 1L** — enough to stop being
ambushed by *dictum*, *estoppel*, *laches*, *certiorari*, *sua sponte* in the first month of
reading. It is not worth 15 hours *during* a semester in which practice exams and outlining
dominate the marginal return of every study hour.

---

## What would make it genuinely valuable

Ranked by value per unit of work.

**1. Reframe the promise.** "Read legal Latin cold" is true and valuable. "Crush 1L" is not
what this does. A one-line change that retires the gimmick charge entirely.

**2. Add an elements layer.** For the ~137 operative terms, add a `rule` field beside `def`
holding the black-letter elements, and an assessment mode that tests element recall (assemble
the three elements of res ipsa in order — the existing `COMPOSE` chip-bank UI already does
exactly this interaction). This is the single highest-value change, and the data schema
absorbs it without restructuring.

**3. Rebalance the curriculum.** Retire Gate XXIII and most of Gate XII; spend the 20 slots on
the missing high-yield stock (consideration, promissory estoppel, proximate cause, mens rea /
actus reus, hearsay, standing, summary judgment, holding, fee simple / remainder / easement /
covenant, respondeat superior). Some have thin Latin roots. The exam does not care about roots.

**4. Add a hypothetical mode.** Two-sentence fact pattern → which doctrine applies. The only
mode that would touch issue-spotting, and the confusable-pair machinery is already most of the
implementation.

**5. Fix the `bona fide` vignette.** Tag the ~30 archaic terms "historical — superseded by X"
so *demurrer* carries its 12(b)(6) successor on its face.

**6. Retire the Bar's 8-hour lockout and 90% threshold, or rename it.** It is not bar prep and
the lockout teaches nothing.

**7. Move backups off manual copy-paste** — periodic file export at minimum.

With #2 and #3, this becomes a tool worth 15 hours of a 1L's semester. Without them, it is an
excellent etymology trainer that a law student will enjoy and that will not move their grades.
