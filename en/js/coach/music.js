// מוזיקת רקע לכל האימונים. רצועות מקוריות שנוצרו עבור האפליקציה (ElevenLabs Music; ההנחיות ב-tools/gen_music.sh).
// המוזיקה הולכת עם אופי התרגיל: לכל אופי יש מאגר רצועות, ובתוך המאגר הבחירה אקראית (בלי לחזור על מה שהתנגן לאחרונה).
//   warm — חימום · calm — מתיחות והרפיה · focus — מיומנות, שיווי משקל וליבה · power — כוח בחדר הכושר
//   groove — קליסתניקס (היפ־הופ) · high — HIIT וסיומת עצימה · run — ריצה · yoga / pil / mob / tai — שיעורים
// כשהתרגיל משתנה והאופי שלו אחר, המוזיקה דועכת ועוברת לרצועה מהמאגר החדש — אבל לא יותר מפעם ב-40 שניות.
// כבויה כברירת מחדל (settings.music). מתנגנת בשקט מתחת למאמן, ומנמיכה את עצמה כשהוא מדבר.
// הנגן הוא <audio> שמחובר למנוע ה-Web Audio של הקול — כך אפשר לשלוט בעוצמה גם באייפון (שם audio.volume לא ניתן לשינוי).
import { keptAlive } from './keepalive.js';
import { get } from '../store.js';
import { onSpeaking, audioCtx } from './voice.js';

const n = (k, to, from = 1) => Array.from({ length: to - from + 1 }, (_, i) => `${k}_${i + from}`);
const POOLS = {
  warm: [...n('warm', 3), 'cali_warm'],
  calm: [...n('calm', 2), 'cali_cool', 'mob_2'],
  focus: n('focus', 3),
  power: n('gym', 10),
  groove: n('cali', 9),
  high: n('hiit', 7),
  run: n('run', 9),
  walk: n('walk', 4),
  // מדיטציה בתנועה (אור): פסיכדלית רגועה ומרחפת לחימום ולהליכה האיטית, פסיכדלית קצבית למקטעים המהירים
  // הרצועות 4–6 הן הגרסה השנייה (25.11.2026, צליל נקי); 1–3 הוסרו אחרי שבעל המוצר שמע בהן רעשים. שמות חדשים — כדי שלא תישאר גרסה ישנה במטמון של הטלפון
  // 7–10: הגרסה השלישית (25.11.2026) — פולקטרוניקה אינסטרומנטלית, פסיכדלית ואורגנית, הסגנון שבעל המוצר בחר; ארבע רגועות וארבע קצביות
  // 11–14: אותן רצועות אחרי עידון (25.11.2026, tools/soften_music.sh) — בלי בס עמוק ובלי צלילים גבוהים וחדים; שלוש מהן הופקו מחדש בלי שייקרים, מחיאות כפיים ופעמונים
  // 15–18 (25.11.2026): בעל המוצר שלח את הקטע עצמו ואמר שהקודמות לא דומות לו. לפי התיאור שלו — פסיביינט, שבטי ושמאני, דאונטמפו — רצועות של כחמש דקות, עם כלי הקשה ובס עמוק.
  // מהקצביות הופקה בינתיים רק אחת (מכסת ההפקה בחשבון אזלה); עד שיופקו השאר, הקודמות נשארות לצדה במאגר
  // 19–22 / 17–21 (16.12.2026): אותן רצועות (15–18 / 16, 11–14) אחרי ניקוי (tools/clean_music.sh) — בעל המוצר שמע שהן צורמות כשמגבירים: בס עמוק מאוד שרמקול טלפון לא מנגן
  medcalm: n('medcalm', 22, 19),
  medbeat: n('medbeat', 21, 17),
  // קואוצ'ינג עם אור (16.12.2026): פסיכדלית, רוחנית וחודרת כמו שאר ההליכות של אור, עם מנגינה אחת ומרחב לחשוב (CP ב-gen_music.sh).
  // 1–3 (חמות וצלולות) הוסרו לבקשת בעל המוצר
  // 7–9 = 4–6 אחרי ניקוי (16.12.2026, clean_music.sh)
  coachcalm: n('coachcalm', 9, 7),
  coachbeat: n('coachbeat', 9, 7),
  // המסע העמוק (16.12.2026): פסיכדלית עמוקה וקוסמית, שמשאירה מקום לקול של אור (DP ב-gen_music.sh)
  // 5–8 / 4–6 = 1–4 / 1–3 אחרי ניקוי (16.12.2026, clean_music.sh)
  deepcalm: n('deepcalm', 8, 5),
  deepbeat: n('deepbeat', 6, 4),
  // המדריך (16.12.2026): פסיכדליה של טקס במדבר, שמשאירה מקום לקול (GP ב-gen_music.sh, אחרי clean_music.sh)
  // 4–6: הגרסה השנייה (16.12.2026) — פסיכדלית ממש, ברוח האלבום (GQ); 1–3 הוסרו
  guidecalm: n('guidecalm', 6, 4),
  guidebeat: n('guidebeat', 6, 4),
  // מדיטציות בוקר ולילה (בלי הליכה): אותו סגנון, בלי ביט; לשינה — איטי ושקט במיוחד
  medstill: n('medstill', 2),
  // 3–8 (25.11.2026): שש רצועות של חמש דקות, פסיכדליות ממש — בעל המוצר שמע שהמוזיקה בלילה חוזרת על עצמה
  medsleep: n('medsleep', 8),
  yoga: n('yoga', 4),
  tai: n('tai', 4),
  pil: n('pil', 4),
  mob: n('mob', 3),
};
// תאימות לאחור: מפתחות ישנים (סוג האימון) → אופי
const ALIAS = { gym: 'power', cali: 'groove', hiit: 'high' };
const moodKey = (m) => (POOLS[m] ? m : POOLS[ALIAS[m]] ? ALIAS[m] : null);

const FULL = 0.42, DUCK = 0.13, MIN_DWELL = 40000;
// קובץ שקט קצר: מתנגן מיד בתוך הנגיעה, כדי שאייפון ירשה לנגן אחר כך את הרצועה עצמה (שנטענת ברקע)
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';

let el = null, gain = null, mood = null, now = null, offSpeak = null, urls = [], alive = false, speaking = false, upT = 0;
let lastSwitch = 0, pending = null, pendT = 0, token = 0;
const recent = [];   // הרצועות האחרונות שהתנגנו — לא חוזרים עליהן מיד

export const hasMusic = (m) => !!moodKey(m);
export const musicOn = () => get().settings.music === true;
export const musicPlaying = () => alive;
// לבדיקות: קפיצה לסוף הרצועה (כדי לבדוק את המעבר לרצועה הבאה), ומצב הנגן
export const musicSeekEnd = () => { if (el && el.duration) el.currentTime = el.duration - 1.5; };
export const musicDropReady = () => { ready = null; };   // לבדיקות: כאילו הרצועה הבאה לא הספיקה לרדת
export const musicState = () => ({ alive, paused: el ? el.paused : null, t: el ? el.currentTime : 0, track: now, mood, real: !!el && !!el.src && !el.src.startsWith('data:'), gain: gain ? gain.gain.value : null, speaking });

const level = () => (speaking ? DUCK : FULL) * Math.min(1, (get().settings.volume ?? 0.9) + 0.1);
function ramp(to, sec) {
  if (!el) return;
  const ctx = audioCtx();
  if (gain && ctx) { try { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(to, ctx.currentTime, sec / 3); } catch { /* */ } } else { try { el.volume = Math.max(0, Math.min(1, to)); } catch { /* */ } }
}
const setLevel = (sec = 0.4) => ramp(level(), sec);

// בחירה אקראית מהמאגר, בלי הרצועות שהתנגנו לאחרונה
function pick(m) {
  const pool = POOLS[m], fresh = pool.filter((t) => !recent.slice(-Math.min(4, pool.length - 1)).includes(t));
  const list = fresh.length ? fresh : pool;
  const t = list[Math.floor(Math.random() * list.length)];
  recent.push(t); if (recent.length > 8) recent.shift();
  return t;
}
async function load(name) {
  const res = await fetch(`../assets/music/${name}.mp3`);   // דרך ה-service worker: נשמר למטמון המדיה ועובד גם בלי רשת
  if (!res.ok) throw new Error('music ' + res.status);
  const u = URL.createObjectURL(await res.blob()); urls.push(u); if (urls.length > 3) URL.revokeObjectURL(urls.shift());
  return u;
}
// הרצועה הבאה מוכנה מראש (25.11.2026): מורידים אותה ברקע בזמן שהנוכחית מתנגנת, כדי שהמעבר בסוף הרצועה לא יחכה לרשת.
// קודם ההורדה התחילה רק כשהרצועה נגמרה — קובץ גדול, ובקליטה חלשה המוזיקה נפסקה (ואם ההורדה נכשלה, לא חזרה עד סוף האימון).
let ready = null;   // { mood, name, url } — הרצועה הבאה, מוכנה לניגון
function prefetch() {
  const m = mood, my = token; if (!alive || (ready && ready.mood === m)) return;
  const name = pick(m);
  load(name).then((url) => { if (alive && mood === m && my === token) ready = { mood: m, name, url }; }).catch(() => { setTimeout(() => { if (alive && my === token) prefetch(); }, 20000); });
}
// מנגן רצועה חדשה מהמאגר הנוכחי. fade: דעיכה קצרה של מה שמתנגן לפני ההחלפה
async function playNext(fade = false) {
  const mine = el, my = ++token, pre = ready && ready.mood === mood ? ready : null, name = pre ? pre.name : pick(mood);
  ready = null;
  try {
    if (fade) ramp(0, 0.5);
    const [u] = await Promise.all([pre ? pre.url : load(name), fade ? new Promise((r) => setTimeout(r, 650)) : null]);
    if (el !== mine || !alive || my !== token) return;
    el.src = u; now = name; ramp(0, 0.01);
    await el.play();
    setLevel(fade ? 1.2 : 0.6);
    prefetch();
  } catch {
    // אין רשת / נחסם: לא נשארים בשקט — הרצועה שהתנגנה מתחילה מחדש, ומנסים שוב את הבאה בעוד רגע
    if (el !== mine || !alive || my !== token) return;
    try { if (el.src && !el.src.startsWith('data:') && (el.ended || el.paused)) { el.currentTime = 0; await el.play(); setLevel(0.6); } } catch { /* */ }
    setTimeout(() => { if (alive && my === token) prefetch(); }, 15000);
  }
}
// שומר: אם המוזיקה אמורה להתנגן והנגן עומד (הדפדפן עצר אותו, או שמעבר נכשל) — מפעילים שוב
let guard = null;
const watch = () => { if (!alive || !el || document.visibilityState === 'hidden') return; if (el.src && !el.src.startsWith('data:') && (el.paused || el.ended)) { if (el.ended) playNext(); else el.play().then(() => setLevel(0.6)).catch(() => {}); } };
const retry = () => { if (alive && el && el.paused && el.src && !el.src.startsWith('data:')) el.play().catch(() => {}); };
const onVis = () => { if (!el || !alive) return; if (document.visibilityState === 'hidden') { if (!keptAlive()) el.pause(); } else el.play().catch(() => {}); };

// חייב להיקרא מתוך נגיעה (התחלת האימון או כפתור המוזיקה). m: אופי התרגיל הנוכחי
export function startMusic(m) {
  const k = moodKey(m);
  if (!k || alive) return;
  mood = k; alive = true; speaking = false; lastSwitch = Date.now(); pending = null;
  el = new Audio(); el.preload = 'auto'; el.src = SILENCE;
  const ctx = audioCtx();
  gain = null;
  if (ctx) { try { const src = ctx.createMediaElementSource(el); gain = ctx.createGain(); gain.gain.value = 0; src.connect(gain); gain.connect(ctx.destination); } catch { gain = null; } }
  el.play().catch(() => {});
  el.addEventListener('ended', () => { if (alive && !el.src.startsWith('data:')) playNext(); });
  clearInterval(guard); guard = setInterval(watch, 6000); ready = null;
  // מנמיכים מיד כשהמאמן מדבר, ומחזירים רק אחרי שקט של שנייה וחצי — כדי שספירת חזרות לא תגרום למוזיקה לעלות ולרדת בין מספר למספר
  offSpeak = onSpeaking((v) => {
    clearTimeout(upT);
    if (v) { speaking = true; setLevel(0.25); } else upT = setTimeout(() => { speaking = false; setLevel(1.2); }, 1500);
  });
  addEventListener('pointerdown', retry, { capture: true, passive: true });
  document.addEventListener('visibilitychange', onVis);
  playNext();
}

// התרגיל השתנה: אם האופי שלו אחר, עוברים למאגר המתאים (לא יותר מפעם ב-40 שניות — אחרת המוזיקה קופצת בין תרגילים קצרים)
export function setMusicMood(m) {
  const k = moodKey(m);
  if (!alive || !k) return;
  clearTimeout(pendT); pending = null;
  if (k === mood) return;
  const wait = MIN_DWELL - (Date.now() - lastSwitch);
  if (wait > 0) { pending = k; pendT = setTimeout(() => { if (alive && pending) { const p = pending; pending = null; setMusicMood(p); } }, wait); return; }
  mood = k; lastSwitch = Date.now();
  playNext(true);
}

// דעיכה ארוכה ואז עצירה — לסוף מדיטציית הלילה
// העצירה שבסוף הדעיכה שייכת לנגן שדעך (25.11.2026): אם בינתיים המוזיקה נעצרה והתחילה מחדש (מדיטציה שנייה אחרי "לילה טוב"), הטיימר הישן לא עוצר את החדשה
let fadeT = 0;
export function fadeOutMusic(sec = 30) { if (!alive) return; const mine = el; ramp(0, sec); clearTimeout(fadeT); fadeT = setTimeout(() => { if (alive && el === mine) stopMusic(); }, sec * 1000); }
export function stopMusic() {
  if (!alive) return;
  alive = false; offSpeak?.(); offSpeak = null; clearTimeout(upT); clearTimeout(pendT); clearTimeout(fadeT); pending = null; token++; clearInterval(guard); guard = null; ready = null;
  removeEventListener('pointerdown', retry, { capture: true });
  document.removeEventListener('visibilitychange', onVis);
  const old = el, g = gain, ctx = audioCtx(), us = urls; el = null; gain = null; urls = []; now = null;
  // דעיכה קצרה, ואז עצירה ושחרור
  if (g && ctx) { try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, 0.25); } catch { /* */ } }
  setTimeout(() => { try { old.pause(); old.removeAttribute('src'); old.load(); } catch { /* */ } us.forEach((u) => URL.revokeObjectURL(u)); }, g ? 900 : 0);
}
