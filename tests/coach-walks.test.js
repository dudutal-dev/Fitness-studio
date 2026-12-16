// "הדרך פנימה" וארבע הליכות קואוצ'ינג עם אור (בקשת בעל המוצר, 16.12.2026; רק ב-MOVA)
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { MED_JOURNEYS, MED_ORDER, MED_ALL, MED_COACH, MED_LINES, MED_POINTS, MED_ABOUT, medLine, medFollow } from '../js/data/med-lines.js';
import { buildMedSession, medShape, MED_MINUTES, medFollowDue, FOLLOW_GAP } from '../js/engine/meditation.js';
import { VOICE_LINES } from '../js/data/voice-lines.js';

const root = new URL('../', import.meta.url);
const has = (p) => existsSync(new URL(p, root));
const read = (p) => readFileSync(new URL(p, root), 'utf8');

test('ארבע הליכות הקואוצ\'ינג: לשונית משלהן, לא בחלונית ההליכה ולא בסבב השבועי', () => {
  assert.deepEqual(MED_COACH, ['guide', 'guide2', 'goal', 'courage', 'decide', 'vision', 'calling']);
  for (const j of MED_COACH) {
    assert.equal(MED_JOURNEYS[j].coach, true, j); assert.ok(MED_JOURNEYS[j].name && MED_JOURNEYS[j].desc, j);
    assert.ok(!MED_ALL.includes(j) && !MED_ORDER.includes(j), j);
    assert.equal(MED_POINTS[j].length, 4); const [about, pts] = MED_ABOUT[j]; assert.ok(about.length > 60); assert.equal(pts.length, 4); assert.ok(pts.every((x) => x.length > 12), j);
  }
  for (const j of MED_ALL) assert.ok(!MED_JOURNEYS[j].coach, j);
  const ui = read('js/views/med-ui.js');
  assert.match(ui, /\['coach', 'קואוצ\\'ינג'\]/); assert.match(ui, /MED_COACH\.map/);
  assert.match(ui, /let tab = tab0 \|\| \(h < 10 \? 'morning' : h >= 21 \|\| h < 4 \? 'night' : 'walk'\);/, 'קואוצ\'ינג לא נפתחת לבד');
  assert.match(read('js/app.js'), /warmMedArt\(\[\.\.\.MED_ALL, \.\.\.MED_COACH, \.\.\.STILL_ALL\]\)/);
});

test('לכל חלק משפט פתיחה ושאלת המשך, עם הקלטה בעברית; ניטרלי למין', () => {
  for (const j of MED_COACH) {
    for (let i = 0; i < 6; i++) { const k = medLine(j, i); assert.ok(MED_LINES[k] && VOICE_LINES[k], k); assert.ok(has(`assets/voice/or/${k}.mp3`), k); }
    for (let i = 1; i <= 4; i++) { const k = medFollow(j, i); assert.equal(k, `${medLine(j, i)}_b`); assert.ok(VOICE_LINES[k], k); assert.ok(has(`assets/voice/or/${k}.mp3`), k); }
    if (!j.startsWith('guide')) { assert.equal(medFollow(j, 0), null); assert.equal(medFollow(j, 5), null); }   // המדריך: גם לפתיחה ולסיום (tests/guide-journey.test.js)
  }
  for (const j of MED_ALL.filter((x) => !MED_JOURNEYS[x].deep)) for (let i = 0; i < 6; i++) assert.equal(medFollow(j, i), null, `${j} ${i}`);
  for (const j of MED_COACH) for (const [k, t] of Object.entries(MED_LINES).filter(([k]) => k.startsWith(`med_${j}_`))) {
    assert.ok(!/(^|[\s,.?])(שלך|איתך|אותך|לך|עצמך|אליך|ממך|בך|אתה)([\s,.?]|$)/.test(t), `${k}: ${t}`);
  }
});

test('מבנה ההליכה: בקצב המהיר לפחות שני חלקים מהירים ושליש מההליכה', () => {
  const want = { goal: ['ssbb', 'sbbp'], courage: ['sbbs', 'bpbs'], decide: ['ssbs', 'sbbs'], vision: ['sssb', 'sbsb'], calling: ['ssss', 'sbbs'], guide: ['ssss', 'sbbs'], guide2: ['ssss', 'bbss'] };
  const K = { stroll: 's', brisk: 'b', power: 'p' };
  for (const j of MED_COACH) {
    assert.equal(medShape(j, 'calm').map((x) => K[x]).join(''), want[j][0]); assert.equal(medShape(j, 'fast').map((x) => K[x]).join(''), want[j][1]);
    for (const minutes of MED_MINUTES) for (const pace of ['calm', 'fast']) {
      const r = buildMedSession(j, { minutes, pace }); assert.equal(r.med, j); assert.equal(r.totalSec, minutes * 60); assert.equal(r.segs.length, 6);
      assert.equal(r.name, `הדרך פנימה · ${MED_JOURNEYS[j].name}`);
      if (pace === 'fast') { const f = r.segs.filter((s) => s.kind === 'brisk' || s.kind === 'power'); assert.ok(f.length >= 2, j); assert.ok(f.reduce((a, s) => a + s.sec, 0) >= r.totalSec / 3, `${j} ${minutes}`); }
    }
  }
});

// סימולציה של חלק אחד: שעון של שנייה, שאלת ההמשך נאמרת פעם אחת במחצית
function simulate({ sec = 400, key = 'med_goal_p1_b', pauseAt = null, pauseFor = 0, cueAt = null } = {}) {
  let said = false, inSeg = 0, lastCueAt = 0; const spoken = [];
  for (let t = 0, now = 1e6; inSeg < sec; t++, now += 1000) {
    const paused = pauseAt != null && t >= pauseAt && t < pauseAt + pauseFor;
    if (!paused) inSeg += 1;
    if (cueAt != null && t === cueAt) lastCueAt = now;
    if (medFollowDue({ key, said, paused, inSeg, sec, now, lastCueAt })) { said = true; spoken.push(inSeg); }
  }
  return spoken;
}
test('שאלת ההמשך: פעם אחת במחצית החלק; לא בהשהיה, לא מיד אחרי הכוונת קצב, ולא במסע בלי _b', () => {
  assert.deepEqual(simulate(), [200]);
  assert.deepEqual(simulate({ key: null }), []);
  // השהיה ארוכה לפני המחצית: הזמן המושהה לא נספר, והשאלה נאמרת כשהחלק באמת הגיע לחצי — פעם אחת
  assert.deepEqual(simulate({ pauseAt: 150, pauseFor: 600 }), [200]);
  // השהיה בדיוק במחצית: מחכים לסיום ההשהיה, ואומרים פעם אחת
  assert.deepEqual(simulate({ pauseAt: 199, pauseFor: 120 }), [200]);
  // הכוונת קצב 10 שניות לפני המחצית — מחכים 20 שניות ממנה
  assert.deepEqual(simulate({ cueAt: 190 }), [190 + FOLLOW_GAP / 1000 + 1]);
  // חלק קצר מדי (פחות מדקה): אין שאלה שתיקטע
  assert.deepEqual(simulate({ sec: 50 }), []);
  // run.js: מחשבים את השאלה בכניסה לחלק, ואחריה שקט מהכוונת קצב; משפטי הקצב ו"חצי דרך" מעדכנים lastCueAt
  const run = read('js/views/run.js');
  assert.match(run, /follows = medS \? medFollows\(medS, i\) : \[\]; fi = 0;/);
  assert.match(run, /medFollowDue\(\{ key: follows\[fi\], said: false, paused, inSeg, sec: sg\.sec, now, lastCueAt, at: followAt\(fi, follows\.length\) \}\)\) \{ tipped = true; say\(follows\[fi\]\); fi \+= 1; lastCueAt = now; paceCooldown = Math\.max\(paceCooldown, now \+ FOLLOW_QUIET\); \}/);
  assert.equal((run.match(/lastCueAt = now;/g) || []).length, 7);
  assert.match(run, /\.\.\.\[0, 1, 2, 3, 4, 5\]\.flatMap\(\(n\) => medFollows\(medS, n\)\)/, 'נטענות מראש');
});

test('מוזיקה משלו, איורים, ושם חדש בכל טקסט שמוצג', () => {
  const run = read('js/views/run.js'), music = read('js/coach/music.js');
  assert.match(run, /MED_JOURNEYS\[med\]\?\.coach \? \(kind === 'brisk' \|\| kind === 'power' \? 'coachbeat' : 'coachcalm'\)/);
  const pool = (k) => music.match(new RegExp(`  ${k}: n\\('${k}', (\\d+), (\\d+)\\)`));
  for (const k of ['coachcalm', 'coachbeat']) { const m = pool(k); assert.ok(m, k); for (let i = Number(m[2]); i <= Number(m[1]); i++) assert.ok(has(`assets/music/${k}_${i}.mp3`), `${k}_${i}`); }
  for (const j of MED_COACH) for (const f of [`${j}.webp`, `${j}_sq.webp`, `${j}.mp4`]) assert.ok(has(`assets/med/${f}`), f);
  // אין יותר "מדיטציה בתנועה" / "הליכה מדיטטיבית" בטקסט שמוצג (הערות לא נבדקות)
  const files = []; const walk = (d) => { for (const n of readdirSync(new URL(d, root))) { const p = `${d}${n}`; if (statSync(new URL(p, root)).isDirectory()) walk(`${p}/`); else if (p.endsWith('.js')) files.push(p); } };
  walk('js/');
  for (const f of files) {
    const code = read(f).split('\n').map((l) => l.replace(/(^|[^:'"`\\])\/\/.*$/, '$1')).join('\n');
    assert.ok(!/מדיטציה בתנועה|הליכה מדיטטיבית|הליכות מדיטטיביות/.test(code), f);
  }
  assert.ok(!/מדיטציה בתנועה|הליכה מדיטטיבית/.test(read('index.html')));
});
