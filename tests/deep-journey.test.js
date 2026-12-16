// המסע העמוק (16.12.2026): מסע רוחני ארוך שבו אור מדברת לאורך כל הדרך, עם מוזיקה פסיכדלית עמוקה משלו
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { MED_JOURNEYS, MED_ALL, MED_COACH, MED_LINES, MED_ABOUT, medLine, medFollows, medFollow } from '../js/data/med-lines.js';
import { VOICE_LINES } from '../js/data/voice-lines.js';
import { buildMedSession, MED_MINUTES, medFollowDue, followAt, FOLLOW_GAP } from '../js/engine/meditation.js';

const root = new URL('../', import.meta.url), read = (p) => readFileSync(new URL(p, root), 'utf8'), has = (p) => existsSync(new URL(p, root));

test('המסע העמוק: בלשונית ההליכה, כרטיס רחב, לא בקואוצ\'ינג ולא בסבב השבועי', () => {
  assert.ok(MED_JOURNEYS.deep.deep); assert.ok(!MED_JOURNEYS.deep.coach);
  assert.equal(MED_ALL[0], 'deep'); assert.ok(!MED_COACH.includes('deep'));
  assert.match(read('js/views/med-ui.js'), /id === 'morning' \|\| id === 'deep' \? 'wide'/);
  assert.equal(MED_ABOUT.deep[1].length, 4);
});

test('אור מדברת לאורך כל הדרך: פתיחה, 2–3 משפטים בכל חלק, וסיום — כולם מוקלטים בעברית ובאנגלית; ניטרלי למין', () => {
  const all = [];
  for (let i = 0; i < 6; i++) { const f = medFollows('deep', i); assert.ok(f.length >= 1 && f.length <= 3, `${i}`); all.push(medLine('deep', i), ...f); }
  assert.equal(medFollow('deep', 1), 'med_deep_p1_b');
  assert.ok(all.length >= 15, `${all.length}`);
  const en = JSON.parse(read('i18n/en/js__data__med-lines.js.json'));
  for (const k of all) {
    assert.ok(MED_LINES[k] && VOICE_LINES[k], k);
    assert.ok(has(`assets/voice/or/${k}.mp3`) && has(`assets/voice-en/or/${k}.mp3`), k);
    assert.ok(en[MED_LINES[k]], `en ${k}`);
    assert.ok(!/(^|[\s,.?])(שלך|איתך|אותך|לך|עצמך|אליך|ממך|בך|אתה)([\s,.?]|$)/.test(MED_LINES[k]), k);
  }
  // המסעות האחרים לא קיבלו משפטים נוספים
  for (const j of MED_ALL.filter((x) => x !== 'deep')) for (let i = 0; i < 6; i++) assert.deepEqual(medFollows(j, i), [], `${j} ${i}`);
});

test('המשפטים מתפזרים בתוך המקטע: כל אחד פעם אחת, לפי הסדר, ובמרווח של 20 שניות לפחות', () => {
  for (const minutes of MED_MINUTES) for (const pace of ['calm', 'fast']) {
    const r = buildMedSession('deep', { minutes, pace }); assert.equal(r.segs.length, 6); assert.equal(r.totalSec, minutes * 60);
    r.segs.forEach((sg, i) => {
      const keys = medFollows('deep', i); let fi = 0, lastCueAt = 0; const at = [];
      for (let inSeg = 1, now = 1e6; inSeg <= sg.sec; inSeg++, now += 1000) {
        if (inSeg === 1) lastCueAt = now;   // משפט הפתיחה של המקטע
        if (keys[fi] && medFollowDue({ key: keys[fi], said: false, paused: false, inSeg, sec: sg.sec, now, lastCueAt, at: followAt(fi, keys.length) })) { at.push(inSeg); fi++; lastCueAt = now; }
      }
      assert.equal(at.length, keys.length, `${minutes} ${pace} ${i}: ${at}`);
      for (let k = 1; k < at.length; k++) assert.ok(at[k] - at[k - 1] >= FOLLOW_GAP / 1000, `${minutes} ${pace} ${i}`);
    });
  }
});

test('מוזיקה פסיכדלית עמוקה משלו, ואיור', () => {
  const run = read('js/views/run.js'), music = read('js/coach/music.js');
  assert.match(run, /MED_JOURNEYS\[med\]\?\.deep \? \(kind === 'brisk' \|\| kind === 'power' \? 'deepbeat' : 'deepcalm'\)/);
  for (const [k, to, from] of [['deepcalm', 8, 5], ['deepbeat', 6, 4]]) { assert.match(music, new RegExp(`  ${k}: n\\('${k}', ${to}, ${from}\\)`)); for (let i = from; i <= to; i++) assert.ok(has(`assets/music/${k}_${i}.mp3`), `${k}_${i}`); }
  assert.match(read('tools/gen_music.sh'), /P\[deepcalm_1\]="\$DP /);
  for (const f of ['deep.webp', 'deep_sq.webp', 'deep.mp4']) assert.ok(has(`assets/med/${f}`), f);
});
