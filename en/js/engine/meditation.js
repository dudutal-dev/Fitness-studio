// מסלול "מדיטציה בתנועה" עם אור (בקשת בעל המוצר, 24.11.2026; רק ב-MOVA): הליכה מדיטטיבית בחוץ, בקצב רגוע או מהיר.
// נוסף לשבוע כתחום נוסף (profile.extras.med), נבחר כמסלול ראשי, או מתחיל מיד מהכרטיס שבמסך הבית. רץ במסך ההליכה החי (views/run.js) עם run.med = מזהה המסע:
// בלי הכוונת קצב ובלי ספירה; אור מדברת בפתיחת כל מקטע (js/data/med-lines.js), והמוזיקה מתחלפת בין רגועה לקצבית לפי המקטע.
// תמיד שישה מקטעים: פתיחה · ארבעה חלקים · סיום — כך שלכל מסע יש שישה קטעי דיבור.
// לכל מסע מבנה משלו (25.11.2026): סוג ההליכה בכל חלק, האורך היחסי של כל חלק, ואורך הפתיחה והסיום — לפי מה שהמסע מבקש מהגוף:
//   שחרור — גל של מאמץ: מגבירים כדי לפרוק, ואז מרפים · ריפוי — הכי עדין, עם פתיחה וסיום ארוכים · חיבור — קצב יציב, ולב ההליכה מעט מהיר יותר
//   בוקר — מתעוררים לאט, והקצב עולה לקראת הסוף
//   איפוס — קצבי (ספירת צעדים ונשימה בצעדים), ומסתיים בשקט · הודיה — נבנה בהדרגה, והסוף קל ומהיר · נוכחות — הליכה איטית מאוד, כמעט בלי שינוי קצב
import { MED_JOURNEYS, MED_ORDER, MED_POINTS } from '../data/med-lines.js';

export const MED_MINUTES = [20, 30, 45];
export const MED_PACES = { calm: 'Calm', fast: 'Brisk' };
// בהליכה מהירה יש בכל מסע לפחות שני חלקים מהירים, שהם לפחות שליש מההליכה (בקשת בעל המוצר, 25.11.2026).
// s = stroll (הליכה רגועה) · b = brisk (הליכה מהירה) · p = power (הליכה נמרצת). w: האורך היחסי של כל חלק. edge: החלק של הפתיחה ושל הסיום מכלל ההליכה
const SHAPES = {
  // מעוררות: גם ב"רגועה" רוב ההליכה מהירה, ופתיחה וסיום קצרים
  energy: { calm: 'bbsb', fast: 'bpbp', w: [1, 1, 0.9, 1.1], edge: [0.1, 0.1] },
  joy: { calm: 'sbsb', fast: 'sbbp', w: [0.9, 1.1, 0.9, 1.1], edge: [0.1, 0.1] },
  morning: { calm: 'ssbb', fast: 'sbbp', w: [0.9, 1, 1, 1.1], edge: [0.12, 0.1] },   // בוקר: מתעוררים בהדרגה, והסוף ערני
  guide2: { calm: 'ssss', fast: 'bbss', w: [1.1, 1.1, 1, 0.9], edge: [0.14, 0.12] },   // המדריך · חלק ב: במהירה — האנרגיה והלב בקצב, הפרח והחזרה ברוגע
  guide: { calm: 'ssss', fast: 'sbbs', w: [1.1, 0.9, 1, 1], edge: [0.16, 0.12] },   // המדריך: פתיחה ארוכה (המדריכה, התנוחה, הכניסה); במהירה — השחרור והדרך בקצב
  deep: { calm: 'ssss', fast: 'bbss', w: [1.1, 1, 1.1, 0.9], edge: [0.14, 0.14] },   // המסע העמוק: רגוע ברובו; במהירה — השחרור והאור בקצב, האחדות והחזרה ברוגע
  release: { calm: 'sbbs', fast: 'bbps', w: [1, 1.1, 1.1, 0.8], edge: [0.12, 0.12] },
  heal: { calm: 'ssss', fast: 'sbbs', w: [1, 1.1, 1, 0.9], edge: [0.15, 0.17] },
  connect: { calm: 'ssbs', fast: 'sbbs', w: [1, 1, 1.1, 0.9], edge: [0.13, 0.13] },
  reset: { calm: 'ssbs', fast: 'bsbs', w: [1, 1, 1.1, 0.9], edge: [0.11, 0.13] },
  thanks: { calm: 'sssb', fast: 'sbsb', w: [0.9, 1, 1, 1.1], edge: [0.12, 0.12] },
  presence: { calm: 'ssss', fast: 'sbsb', w: [1, 1, 1, 1], edge: [0.14, 0.14] },
  // קואוצ'ינג עם אור (16.12.2026): מטרה — מחשבה ותנופה לצעד הראשון · אומץ — פוגשים את הפחד בקצב, ונרגעים כשבוחרים צעד
  // החלטה — שתי הדרכים בקצב, וההחלטה ברוגע · חזון — חלומי, והסוף פתוח וקדימה
  goal: { calm: 'ssbb', fast: 'sbbp', w: [1, 1, 1, 1.1], edge: [0.12, 0.1] },
  courage: { calm: 'sbbs', fast: 'bpbs', w: [1, 1.1, 1, 0.9], edge: [0.12, 0.12] },
  decide: { calm: 'ssbs', fast: 'sbbs', w: [1, 1, 1.1, 0.9], edge: [0.12, 0.13] },
  vision: { calm: 'sssb', fast: 'sbsb', w: [1, 1, 1, 1.1], edge: [0.13, 0.12] },
  calling: { calm: 'ssss', fast: 'sbbs', w: [1.1, 1, 1, 0.9], edge: [0.15, 0.15] },   // ייעוד: רוחנית ושקטה; במהירה — הלב של ההליכה בקצב
};
const KIND = { s: 'stroll', b: 'brisk', p: 'power' }, KIND_NAME = { stroll: 'calm walk', brisk: 'brisk walk', power: 'power walk' };
const seg = (kind, sec, label, point) => ({ kind, sec, label, ...(point ? { point } : {}) });
const round15 = (sec) => Math.max(60, Math.round(sec / 15) * 15);

// סוגי ההליכה בארבעת החלקים של מסע, בקצב שנבחר
export const medShape = (journey, pace = 'calm') => [...(SHAPES[journey] || SHAPES.release)[pace === 'fast' ? 'fast' : 'calm']].map((c) => KIND[c]);
// רמת המאמץ של ההליכה: 1 עדינה · 2 בינונית · 3 נמרצת — לפי החלק של ההליכה המהירה והנמרצת
export function medEffort(journey, pace = 'calm') {
  const sh = SHAPES[journey] || SHAPES.release, k = medShape(journey, pace), tot = sh.w.reduce((a, b) => a + b, 0);
  const load = k.reduce((a, x, i) => a + (x === 'power' ? 1.5 : x === 'brisk' ? 1 : 0) * sh.w[i], 0) / tot;
  return load >= 0.6 ? 3 : load >= 0.2 ? 2 : 1;
}
export const MED_EFFORT = ['', 'Gentle', 'Moderate', 'Vigorous'];

// הליכה אחת. pace: calm / fast — בוחר את מבנה המסע; minutes: האורך הכולל
// anyLength: במסע בשלבים ההליכה הארוכה מתארכת בחמש דקות בכל פעם (15–65 דקות)
export function buildMedSession(journey = 'release', { minutes = 30, pace = 'calm', anyLength = false } = {}) {
  const j = MED_JOURNEYS[journey] ? journey : 'release', mins = MED_MINUTES.includes(minutes) || (anyLength && minutes >= 15 && minutes <= 65 && minutes % 5 === 0) ? minutes : 30, pc = pace === 'fast' ? 'fast' : 'calm';
  const sh = SHAPES[j], kinds = medShape(j, pc), total = mins * 60;
  const warm = round15(total * sh.edge[0]), cool = round15(total * sh.edge[1]), main = total - warm - cool, wsum = sh.w.reduce((a, b) => a + b, 0);
  const parts = sh.w.map((w) => round15((main * w) / wsum)); parts[3] += main - parts.reduce((a, b) => a + b, 0);   // העיגול נסגר בחלק האחרון
  const segs = [seg('warm', warm, 'Opening at a slow walk', 'Opening'),
    ...kinds.map((k, i) => seg(k, parts[i], `${MED_POINTS[j][i]} · ${KIND_NAME[k]}`, MED_POINTS[j][i])),
    seg('cool', cool, 'Closing at a slow walk', 'Closing')];
  return { type: 'med', walk: true, med: j, medPace: pc, effort: medEffort(j, pc), name: `Inward · ${MED_JOURNEYS[j].name}`, icon: MED_JOURNEYS[j].icon, segs, totalSec: segs.reduce((t, s) => t + s.sec, 0), pace: {}, lvl: 0 };
}
// שאלת ההמשך בקואוצ'ינג (16.12.2026): האם לומר אותה עכשיו. נאמרת פעם אחת לחלק (said), כשעברה מחצית מהזמן שלו (inSeg לפי השעון של האימון —
// הזמן שהדף ישן לא נספר, כך שחזרה מדף רדום או מהשהיה לא "מקדמת" אותה), לא בהשהיה, לא כשנשארו פחות מ-30 שניות (משפט החלק הבא היה קוטע אותה),
// ולא ב-20 השניות שאחרי משפט הכוונת קצב או "חצי דרך" (lastCueAt) — מחכים.
export const FOLLOW_GAP = 20000, FOLLOW_QUIET = 30000;
// at: החלק של המקטע שבו המשפט מגיע (ברירת מחדל: מחצית; במסע העמוק — k/(n+1) לכל אחד מ-n משפטים). lastCueAt מתעדכן גם אחרי משפט המשך, כך שבין שניים יש 20 שניות לפחות
export function medFollowDue({ key, said, paused, inSeg, sec, now, lastCueAt = 0, at = 0.5 }) {
  return !!key && !said && !paused && sec > 0 && inSeg >= sec * at && sec - inSeg > 30 && now - lastCueAt >= FOLLOW_GAP;
}
export const followAt = (k, n) => (k + 1) / (n + 1);
// המסע של השבוע: מתחלף כל שבוע, לפי הסדר
export const weekJourney = (weekIdx = 0) => MED_ORDER[((weekIdx % MED_ORDER.length) + MED_ORDER.length) % MED_ORDER.length];
// n הליכות מדיטטיביות לשבוע: המסע של השבוע; כשיש יותר מאחת — הבאות במסעות הבאים, כך שבשבוע יש גיוון
export function buildMedSessions(profile, n, { blockIndex = 0, weekInBlock = 0 } = {}) {
  const w = blockIndex * 4 + weekInBlock, minutes = profile?.medMin || 30, pace = profile?.medPace || 'calm';
  return Array.from({ length: Math.max(1, n) }, (_, i) => {
    const run = buildMedSession(weekJourney(w + i), { minutes, pace });
    return { name: run.name, focus: MED_JOURNEYS[run.med].desc, track: 'med', runOnly: true, minutes: Math.round(run.totalSec / 60), items: [], warmup: [], cooldown: [], run };
  });
}

// מדיטציה בתנועה כמסלול ראשי: 2–6 הליכות בשבוע; המסע של השבוע ואחריו הבאים בתור. בלי רמות — הקצב והאורך נבחרים (profile.medPace / medMin)
export const MED_PHASE = { id: 'med', name: 'Inward', desc: 'Walks with Or. Each week a different journey opens the week: release, healing, connection, reset, gratitude and presence.' };
export const MED_WEEKS = [{ name: 'Week one', rpe: 3, volume: 1, load: 1 }, { name: 'Week two', rpe: 3, volume: 1, load: 1 }, { name: 'Week three', rpe: 3, volume: 1, load: 1 }, { name: 'Week four', rpe: 3, volume: 1, load: 1 }];
export function buildMedWeek(profile, { blockIndex = 0, weekInBlock = 0, days = null } = {}) {
  const n = days ?? Math.min(6, Math.max(2, profile.days || 3));
  const sessions = buildMedSessions(profile, n, { blockIndex, weekInBlock }).map((x, i) => ({ day: i + 1, ...x }));
  return { blockIndex, weekInBlock, phase: MED_PHASE, week: MED_WEEKS[weekInBlock % 4], sessions };
}
