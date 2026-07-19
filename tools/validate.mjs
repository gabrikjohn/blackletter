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
const src = [read('depth.js'), read('drill.js'), read('gates.js'), read('ipa.js')].join('\n;\n');
const scope = new Function(`${src}
  return { LEVELS, ETYM, CONFUSABLES, INFER_POOL, IPA, DEPTH: window.DEPTH, DRILL: window.DRILL_POOL };`)();
const { LEVELS, ETYM, CONFUSABLES, INFER_POOL, IPA, DEPTH, DRILL } = scope;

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

if (errors.length) {
  console.error(`FAIL — ${errors.length} problem(s):`);
  errors.forEach(e => console.error('  · ' + e));
  process.exit(1);
}
console.log(`OK — 24 gates · ${gateWords.length} gate words · ${inferWords.length} infer · ${DRILL.length} drill · ${Object.keys(IPA).length} IPA · ${CONFUSABLES.length} confusables — all invariants hold`);
