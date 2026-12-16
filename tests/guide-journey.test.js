// המדריך (16.12.2026): מסע רוחני בקואוצ'ינג ברוח "המדריך" — נפתח בפרק הראשון שלו (המדריכה, התנוחה, הכניסה), אור מדברת לאורך כל הדרך, ומוזיקה משלו
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { MED_JOURNEYS, MED_ALL, MED_COACH, MED_LINES, MED_ABOUT, medLine, medFollows } from '../js/data/med-lines.js';
import { VOICE_LINES } from '../js/data/voice-lines.js';
import { buildMedSession, MED_MINUTES, medFollowDue, followAt, FOLLOW_GAP } from '../js/engine/meditation.js';

const root = new URL('../', import.meta.url), read = (p) => readFileSync(new URL(p, root), 'utf8'), has = (p) => existsSync(new URL(p, root));

test('המדריך: ראשון בלשונית הקואוצ\'ינג, לא בהליכה ולא בסבב השבועי', () => {
  assert.equal(MED_COACH[0], 'guide'); assert.match(read('js/views/med-ui.js'), /id === 'guide' \? 'wide' : ''/); assert.match(read('css/app.css'), /\.med-j:not\(\.wide\) small \{[^}]*-webkit-line-clamp: 3/); assert.ok(!MED_ALL.includes('guide'));
  assert.ok(MED_JOURNEYS.guide.coach); assert.equal(MED_JOURNEYS.guide.music, 'guide'); assert.match(MED_JOURNEYS.guide.openTxt, /המדריכה, התנוחה/); assert.match(read('js/views/med-ui.js'), /J\.openTxt \? esc\(J\.openTxt\)/); assert.equal(MED_ABOUT.guide[1].length, 4);
});

test('הפתיחה היא הפרק הראשון של "המדריך": המדריכה, התנוחה, הכניסה; משפטים בכל מקטע, מוקלטים בעברית ובאנגלית', () => {
  assert.deepEqual(medFollows('guide', 0), ['med_guide_open_b', 'med_guide_open_c']);
  assert.match(MED_LINES.med_guide_open, /המדריכה/); assert.match(MED_LINES.med_guide_open_b, /^התנוחה/); assert.match(MED_LINES.med_guide_open_c, /הכניסה/);
  const en = JSON.parse(read('i18n/en/js__data__med-lines.js.json'));
  let n = 0;
  for (let i = 0; i < 6; i++) for (const k of [medLine('guide', i), ...medFollows('guide', i)]) {
    n++; assert.ok(MED_LINES[k] && VOICE_LINES[k], k);
    assert.ok(has(`assets/voice/or/${k}.mp3`) && has(`assets/voice-en/or/${k}.mp3`), k); assert.ok(en[MED_LINES[k]], `en ${k}`);
    assert.ok(!/(^|[\s,.?])(שלך|איתך|אותך|לך|עצמך|אליך|ממך|בך|אתה)([\s,.?]|$)/.test(MED_LINES[k]), k);
  }
  assert.ok(n >= 15, `${n}`);
});

test('כל המשפטים נאמרים בכל אורך ובכל קצב, במרווח של 20 שניות לפחות', () => {
  for (const minutes of MED_MINUTES) for (const pace of ['calm', 'fast']) {
    const r = buildMedSession('guide', { minutes, pace }); assert.equal(r.segs.length, 6); assert.equal(r.totalSec, minutes * 60);
    r.segs.forEach((sg, i) => {
      const keys = medFollows('guide', i); let fi = 0, lastCueAt = 0; const at = [];
      for (let inSeg = 1, now = 1e6; inSeg <= sg.sec; inSeg++, now += 1000) {
        if (inSeg === 1) lastCueAt = now;
        if (keys[fi] && medFollowDue({ key: keys[fi], said: false, paused: false, inSeg, sec: sg.sec, now, lastCueAt, at: followAt(fi, keys.length) })) { at.push(inSeg); fi++; lastCueAt = now; }
      }
      assert.equal(at.length, keys.length, `${minutes} ${pace} ${i}: ${at}`);
      for (let k = 1; k < at.length; k++) assert.ok(at[k] - at[k - 1] >= FOLLOW_GAP / 1000);
    });
  }
});

test('מוזיקה פסיכדלית משלו (music: guide), ואיור', () => {
  const run = read('js/views/run.js'), music = read('js/coach/music.js');
  assert.match(run, /MED_JOURNEYS\[med\]\?\.music \? MED_JOURNEYS\[med\]\.music \+ \(kind === 'brisk' \|\| kind === 'power' \? 'beat' : 'calm'\)/);
  for (const k of ['guidecalm', 'guidebeat']) { assert.match(music, new RegExp(`  ${k}: n\\('${k}', 6, 4\\)`)); for (let i = 4; i <= 6; i++) assert.ok(has(`assets/music/${k}_${i}.mp3`), `${k}_${i}`); }
  assert.match(read('tools/gen_music.sh'), /P\[guidecalm_4\]="\$GQ /);
  for (const f of ['guide.webp', 'guide_sq.webp', 'guide.mp4']) assert.ok(has(`assets/med/${f}`), f);
});

test('בלי הברכה הקבועה ("אני אור… אדבר מעט") במסעות שהפתיחה שלהם היא ההיכרות — המדריך והמסע העמוק', () => {
  assert.ok(MED_JOURNEYS.guide.ownOpen); assert.ok(MED_JOURNEYS.deep.ownOpen);
  for (const j of [...MED_ALL, ...MED_COACH].filter((x) => !['guide', 'deep'].includes(x))) assert.ok(!MED_JOURNEYS[j].ownOpen, j);
  const run = read('js/views/run.js');
  assert.match(run, /const ownOpen = !!\(medS && MED_JOURNEYS\[medS\]\?\.ownOpen\);\n  if \(walkS && !ownOpen\) say\(medS \? 'med_hello' : 'walk_hello'/);
  assert.match(run, /run\.type !== 'test' && !ownOpen\) \{ const c0 = ctxStart/);
  assert.match(MED_LINES.med_hello, /אדבר מעט/);   // הסיבה
});
