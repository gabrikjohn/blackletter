// Content-invariant checker for the Blackletter curriculum.
// Usage: node tools/validate.mjs   (exits 1 on any failure)
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const read = f => readFileSync(join(pub, f), 'utf8');

globalThis.window = { PRONUNCIATIONS: {} };
globalThis.document = { getElementById: () => null, addEventListener: () => {} };

// Evaluate the data scripts in one scope so top-level consts are shared.
const src = [read('depth.js'), read('drill.js'), read('gates.js'), read('ipa.js'), read('doctrines.js')].join('\n;\n');
const scope = new Function(`${src}
  return { LEVELS, ETYM, CONFUSABLES, INFER_POOL, IPA, DEPTH: window.DEPTH, DRILL: window.DRILL_POOL,
           DOX: window.DOCTRINES, CASEBOOK: window.CASEBOOK };`)();
const { LEVELS, ETYM, CONFUSABLES, INFER_POOL, IPA, DEPTH, DRILL, DOX, CASEBOOK } = scope;

const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

// Gates
check(LEVELS.length === 24, `expected 24 gates, got ${LEVELS.length}`);
LEVELS.forEach((l, i) => {
  check(l.id === i + 1, `gate at index ${i} has id ${l.id}`);
  check(l.words.length === 10, `gate ${l.id} has ${l.words.length} words`);
  l.roots.forEach(r => check(!!ETYM[r.root], `gate ${l.id}: no ETYM for root "${r.root}"`));
  l.words.forEach(w => {
    check(w.distractors.length === 3, `${w.word}: ${w.distractors.length} distractors`);
    check(Array.isArray(w.kin), `${w.word}: kin missing`);
    check(w.parts.every(p => p.length === 2), `${w.word}: malformed parts`);
    check(!!w.pron && !!w.def && !!w.sentence, `${w.word}: missing pron/def/sentence`);
    const d = DEPTH[w.word];
    check(!!d && !!d.v && !!d.e, `${w.word}: missing DEPTH entry`);
    if (d) check(!d.v.toLowerCase().includes(w.word.toLowerCase()), `${w.word}: vignette contains the word`);
  });
});

// Cross-pool word uniqueness
const gateWords = LEVELS.flatMap(l => l.words.map(w => w.word));
const inferWords = INFER_POOL.map(f => f.word);
const drillWords = DRILL.map(d => d.word);
const all = [...gateWords, ...inferWords, ...drillWords];
const dupes = all.filter((w, i) => all.indexOf(w) !== i);
check(dupes.length === 0, `duplicate words across pools: ${dupes.join(', ')}`);

// INFER_POOL: req is a 0-based LEVELS index
INFER_POOL.forEach(f => {
  check(Number.isInteger(f.req) && f.req >= 0 && f.req < LEVELS.length, `${f.word}: bad infer req ${f.req}`);
  check(f.distractors.length === 3, `${f.word}: ${f.distractors.length} distractors`);
  check(!!f.roots, `${f.word}: missing roots note`);
});

// DRILL_POOL: req is a 1-based gate id, b in [-0.6, 2.9]
DRILL.forEach(d => {
  check(Number.isInteger(d.req) && d.req >= 1 && d.req <= 24, `${d.word}: bad drill req ${d.req}`);
  check(d.b >= -0.6 && d.b <= 2.9, `${d.word}: b ${d.b} out of range`);
  check(d.distractors.length === 3, `${d.word}: ${d.distractors.length} distractors`);
  check(!!d.ety, `${d.word}: missing ety`);
});

// CONFUSABLES: both members must be taught gate words, ans must be one of them
const gw = new Set(gateWords);
CONFUSABLES.forEach(p => {
  check(gw.has(p.a) && gw.has(p.b), `confusable ${p.a}/${p.b}: member not a gate word`);
  check(p.ans === p.a || p.ans === p.b, `confusable ${p.a}/${p.b}: ans "${p.ans}" not a member`);
  check(p.s.includes('___'), `confusable ${p.a}/${p.b}: sentence has no blank`);
});

// IPA coverage for every word in every pool
all.forEach(w => check(!!IPA[w], `${w}: missing IPA`));

// ---- Casebook (doctrine layer) ----
// The engine needs at least 4 options for a spot item and at least 3 foil
// elements for an elements item, so every doctrine needs enough near neighbours.
check(!!CASEBOOK && !!CASEBOOK.course && !!CASEBOOK.disclaimer, 'CASEBOOK metadata missing course or disclaimer');
const doxIds = new Set(DOX.map(d => d.id));
check(doxIds.size === DOX.length, 'duplicate doctrine ids');
DOX.forEach(d => {
  check(!!d.id && !!d.name && !!d.area, `${d.id || '(no id)'}: missing id/name/area`);
  check(Array.isArray(d.elements) && d.elements.length >= 2, `${d.id}: needs at least 2 elements`);
  check(!!d.effect, `${d.id}: missing effect`);
  check(Array.isArray(d.triggers) && d.triggers.length > 0, `${d.id}: missing triggers`);
  check(Array.isArray(d.snippets) && d.snippets.length >= 3, `${d.id}: needs at least 3 snippets`);
  (d.snippets || []).forEach((s, i) => {
    check(!!s.s && !!s.why, `${d.id}: snippet ${i} missing s/why`);
    // a snippet naming its own doctrine gives the answer away
    check(!s.s.toLowerCase().includes(d.name.toLowerCase()), `${d.id}: snippet ${i} contains the doctrine name`);
  });
  // Spotting items are drawn only from positive snippets — facts where the
  // doctrine actually applies. A doctrine with fewer than two would serve the
  // same item every time, so the pool has to carry a spare.
  const pos = (d.snippets || []).filter(s => !s.neg);
  check(pos.length >= 2, `${d.id}: only ${pos.length} positive snippet(s) — spotting needs 2+`);
  (d.contrast || []).forEach(c => check(doxIds.has(c), `${d.id}: contrast "${c}" is not a doctrine id`));
  (d.splits || []).forEach((s, i) => check(!!s.view && !!s.rule, `${d.id}: split ${i} missing view/rule`));
  // enough distinct neighbouring elements to build a mixed list
  const neighbours = [...(d.contrast || []).map(c => DOX.find(x => x.id === c)),
                      ...DOX.filter(x => x.area === d.area && x.id !== d.id)].filter(Boolean);
  const own = new Set(d.elements);
  const foils = new Set(neighbours.flatMap(n => n.elements).filter(e => !own.has(e)));
  check(foils.size >= 3, `${d.id}: only ${foils.size} distinct foil elements available (need 3)`);
  check(neighbours.length >= 3, `${d.id}: only ${neighbours.length} neighbours for spot foils (need 3)`);
  if (d.apply) {
    check(!!d.apply.element && !!d.apply.facts, `${d.id}: apply missing element/facts`);
    check(Array.isArray(d.apply.pro) && d.apply.pro.length >= 2, `${d.id}: apply needs 2+ pro points`);
    check(Array.isArray(d.apply.con) && d.apply.con.length >= 2, `${d.id}: apply needs 2+ con points`);
  }
});
check(DOX.some(d => d.apply), 'no doctrine carries an apply rubric — the application mode would be empty');

if (errors.length) {
  console.error(`FAIL — ${errors.length} problem(s):`);
  errors.forEach(e => console.error('  · ' + e));
  process.exit(1);
}
const snippetCt = DOX.reduce((a, d) => a + d.snippets.length, 0);
const elementCt = DOX.reduce((a, d) => a + d.elements.length, 0);
console.log(`OK — 24 gates · ${gateWords.length} gate words · ${inferWords.length} infer · ${DRILL.length} drill · ${Object.keys(IPA).length} IPA · ${CONFUSABLES.length} confusables`);
console.log(`OK — casebook: ${DOX.length} doctrines · ${elementCt} elements · ${snippetCt} snippets · ${DOX.filter(d => d.apply).length} apply rubrics — all invariants hold`);
