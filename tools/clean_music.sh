#!/bin/bash
# ניקוי המוזיקה של אור (16.12.2026): בעל המוצר שמע שהמוזיקה של המסעות "צורמת" כשמגבירים. הסיבה: בס עמוק מאוד (מתחת ל-60 הרץ — עד 45% מהאנרגיה ברצועה),
# שרמקול של טלפון ואוזניות קטנות לא מנגנים — הם רועדים ומעוותים בעוצמה גבוהה. כאן: חיתוך תלול מתחת ל-90 הרץ, הנמכה קלה של התחום הצורם (סביב 3 קילוהרץ)
# ושל הצלילים הגבוהים והחדים, וחיתוך מעל 14; ואז איזון עוצמה עם מרווח (שיא ‎-3 dB) ומגביל.
# שימוש: tools/clean_music.sh <מקור> <שם חדש> [...]  — המקור: assets/_src/music/<מקור>.mp3 אם קיים, אחרת assets/music/<מקור>.mp3. תמיד שם חדש (מטמון הטלפון).
set -e
cd "$(dirname "$0")/.."
F="highpass=f=90,highpass=f=90,highpass=f=90,bass=g=-1.5:f=140,equalizer=f=3000:t=o:w=1.5:g=-4,treble=g=-4:f=6500,lowpass=f=13000,loudnorm=I=-18:TP=-3:LRA=11"
# BRIGHT=1 — לרצועות עם צלילים גבוהים חדים במיוחד (מעל 10 קילוהרץ): ריכוך חזק יותר, וחיתוך מעל 10
# PRES=<dB> — הנמכה עמוקה יותר של התחום הצורם סביב 3 קילוהרץ (ברירת מחדל ‎-4; לסיטאר בהיר, למשל, ‎-7)
[ -n "$PRES" ] && F="${F/w=1.5:g=-4/w=1.5:g=$PRES}"
[ -n "$BRIGHT" ] && F="${F/treble=g=-4:f=6500,lowpass=f=13000/treble=g=-7:f=5500,lowpass=f=10000}"
while [ $# -ge 2 ]; do
  raw=assets/_src/music/$1.mp3; [ -f "$raw" ] || raw=assets/music/$1.mp3
  out=assets/music/$2.mp3
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$raw"); fo=$(python3 -c "print(max(0, float('$d') - 6))")
  ffmpeg -hide_banner -loglevel error -y -i "$raw" -af "$F,afade=t=in:d=2.5,afade=t=out:st=$fo:d=6,alimiter=limit=0.7:level=disabled" -ar 44100 -ac 2 -c:a libmp3lame -b:a 128k "$out"
  echo "$1 → $2 ✓"; shift 2
done
