// מדיטציה בתנועה עם אור (בקשת בעל המוצר, 24.11.2026; רק ב-MOVA): ששת המסעות והטקסטים שאור אומרת.
// לכל מסע: open (בחימום) · p1–p4 (בפתיחת כל אחד מארבעת חלקי ההליכה) · close (בהליכה הרגועה שבסוף).
// הכללים: דיבור קצר על רעיון אחד ואחריו שתיקה ארוכה עם המוזיקה; הכול בלשון ניטרלית ("הולכים", "נושמים") — בלי גרסאות נקבה ובלי שמות;
// מדיטציה בעיניים פקוחות — הולכים בחוץ, והמבט נשאר על הדרך. משפט חדש: מוסיפים כאן, ואז צינור הקולות.
export const MED_JOURNEYS = {
  // מדיטציית בוקר (בקשת בעל המוצר, 25.11.2026): לפתוח את היום — מוצעת ראשונה בבוקר, ולא חלק מהסבב השבועי
  morning: { name: 'Morning', icon: 'bolt', desc: 'Wake up, breathe, and choose one thing for today' },
  // המסע העמוק (בקשת בעל המוצר, 16.12.2026): מסע רוחני ארוך שבו אור מדברת לאורך כל הדרך, כמו מסע האלבום ב"המדריך" —
  // הגעה, שחרור (הכי הרבה מילים), האור שבפנים, אחדות (רחב ושקט), חזרה לגוף ולשם, ואינטגרציה. מוזיקה משלו, עמוקה יותר (deepcalm / deepbeat)
  deep: { name: 'The Deep Journey', icon: 'sparkle', desc: 'A long journey inward: release, light, oneness, and the way home', deep: true, ownOpen: true },
  // שתי הליכות מעוררות ואנרגטיות (בקשת בעל המוצר, 25.11.2026) — הקצב כמעט כולו מהיר; לא בסבב השבועי
  energy: { name: 'Energy', icon: 'bolt', desc: 'Wake the body, and feel the power in it' },
  joy: { name: 'Joy', icon: 'star', desc: 'A light step, a small smile, and an open heart' },
  release: { name: 'Release', icon: 'leaf', desc: 'What\'s heavy drops away with every exhale and every step' },
  heal: { name: 'Healing', icon: 'heart', desc: 'Gentle attention to the body, one place at a time' },
  connect: { name: 'Connection', icon: 'sparkle', desc: 'To the ground, to what\'s around you, and to the people who matter' },
  reset: { name: 'Reset', icon: 'target', desc: 'A quiet head, and one intention for the rest of the day' },
  thanks: { name: 'Gratitude', icon: 'star', desc: 'Three good things, one in each part of the way' },
  presence: { name: 'Presence', icon: 'flame', desc: 'The senses, one by one — being here' },
  // קואוצ'ינג עם אור (בקשת בעל המוצר, 16.12.2026): לא מדיטציה — אור שואלת, ושקט ארוך לחשוב בזמן ההליכה. לשונית משלהם בחלונית (MED_COACH)
  goal: { name: 'Goal', icon: 'target', desc: 'Choose one thing, and leave with the first step', coach: true },
  courage: { name: 'Courage', icon: 'flame', desc: 'What holds us back, and how we walk anyway', coach: true },
  decide: { name: 'Decision', icon: 'sparkle', desc: 'Two paths, one walk, and an answer', coach: true },
  vision: { name: 'Vision', icon: 'star', desc: 'A letter to myself, one year from now', coach: true },
  // הליכה רוחנית יותר, בסגנון המסעות (בקשת בעל המוצר, 16.12.2026)
  calling: { name: 'Calling', icon: 'sparkle', desc: 'Listening to the inner voice, and hearing where it calls', coach: true },
  // המדריך (בקשת בעל המוצר, 16.12.2026): מסע רוחני בקואוצ'ינג, ברוח "המדריך" שבאלבום "תפילות פסיכדליות" — פותח בפרק הראשון שלו
  // (המדריך, התנוחה, הכניסה), ואור מדברת לאורך כל הדרך (כמו המסע העמוק: משפטי המשך בכל מקטע). מוזיקה משלו: guidecalm / guidebeat
  guide: { name: 'The Guide · Part A', icon: 'sparkle', desc: 'A spiritual journey with Or as your guide: a gate of light, all things pass, the one consciousness, and the seed', coach: true, music: 'guide', ownOpen: true,
    openTxt: 'The first chapter of the guide: the guide, the posture, and passing through a gate of light. At a slow walk.', closeTxt: 'Slowing down, gratitude, and the real guide who was always inside.' },
  // המדריך · חלק ב (בקשת בעל המוצר, 16.12.2026: "תמשיך אותו"): ממשיך את חלק א, באותו סגנון, באותה מוזיקה ובלי הברכה הקבועה
  guide2: { name: 'The Guide · Part B', icon: 'sparkle', desc: 'Going further in: the energy in the body, the heart, a flower of light, and death and birth', coach: true, music: 'guide', ownOpen: true,
    openTxt: 'Back to the guide: the familiar posture, and the gate that is still open. At a slow walk.', closeTxt: 'Slowing down, thanks to earth, water, fire and air, and see you at the gate.' },
};
// "הנקודות" של כל מסע — שם קצר לכל אחד מארבעת חלקי ההליכה (הרעיון שאור מדברת עליו שם). מופיעות בשם המקטע, ובסיום — על מפת המסלול.
export const MED_POINTS = {
  morning: ['Wake the body', 'First light', 'What matters today', 'A first step'],
  deep: ['All things pass', 'The light within', 'One with everything', 'Back to the body'],
  energy: ['A waking breath', 'A strong step', 'Warmth in the belly', 'Where the power goes'],
  joy: ['A small smile', 'In rhythm', 'A good moment', 'Pass it on'],
  release: ['A long exhale', 'The hand opens', 'Leave it on the trail', 'Lightness'],
  heal: ['From the soles of the feet', 'Breathe into the place', 'A hand on the heart', 'Trust the body'],
  connect: ['Lift your gaze', 'Someone you love', 'Wish them well', 'Connecting inward'],
  reset: ['Counting steps', 'Four in, six out', 'Passing thoughts', 'One intention'],
  thanks: ['Thanks to the body', 'Thanks to a person', 'Thanks for the moment', 'Three good things'],
  presence: ['Touch', 'Sight', 'Hearing', 'All together'],
  goal: ['What we really want', 'Why it matters', 'What\'s already here', 'A first step'],
  courage: ['Naming it', 'Where in the body', 'What it protects', 'A brave step'],
  decide: ['The question', 'The first path', 'The second path', 'The heart chooses'],
  vision: ['A year ahead', 'One day there', 'What changed', 'The letter'],
  calling: ['Quieting', 'The inner voice', 'What lights the heart', 'A step on the way'],
  guide: ['All things pass', 'The one consciousness', 'The seed', 'The name and the light'],
  guide2: ['Earth, water and fire', 'The heart, the voice and the eye', 'A flower of light', 'Death and birth'],
};
// מסך המסע (בקשת בעל המוצר, 25.11.2026): מה מצפה במסע — פסקה אחת, ומשפט קצר לכל אחת מארבע הנקודות. מוצג לפני היציאה להליכה (views/med-ui.js)
export const MED_ABOUT = {
  guide2: ['The second part of the guide, in the same style and with the same music, and Or speaks all the way through. We return to the posture and pass through the gate again, then rise with the energy in the body: the earth in the soles of the feet, water in the belly, fire above the navel, the heart, the voice, and the third eye. At the crown a flower of light opens, and one consciousness walks the path. At the end, death and birth: what ended today, and what was born. Best after Part A, at 30 or 45 minutes.',
    ['Red warmth from the earth, orange water in the belly, and yellow fire above the navel.', 'A green, wide heart, a clear blue voice, and violet light between the brows.', 'Like sun shutters opening. The light fills the whole body.', 'Leaves turning into earth, and a new tree. What ended today, and what was born.']],
  guide: ['A spiritual journey where Or is the guide, and she speaks all the way through. It opens like the first chapter of "The Guide": who guides, the posture, and passing through a gate of light. Then all things pass, like clouds over a mountain; the way that has no name, the wheels of light and the one consciousness; the seed planted deep; and the return to our name and to the world, with a little of the light. Its own psychedelic music. Best at 30 or 45 minutes.',
    ['Clouds over a mountain. Water flows down, fire rises, and all is in harmony.', 'Few words. Rising energy, wheels of light, and one consciousness.', 'What opened is planted deep, and will grow in its own time.', 'We say our name in the heart, and return to the world with a little of the light.']],
  deep: ['A long spiritual journey, and Or guides it from beginning to end. We arrive in the body, let go of what passes, kindle the light within, open up to everything, and slowly return home: to the body, to our name, to life. Deep psychedelic music, and a mostly calm walk. Best at 30 or 45 minutes.',
    ['Thoughts, sounds, steps: everything comes, and everything goes.', 'A soft light in the center of the chest, spreading through the whole body.', 'The boundaries soften. Wide, and quiet.', 'The feet, the clothes, our name, and home.']],
  morning: ['A walk that opens the day. You start slowly, while the body is still waking, and the pace builds gradually. By the end you have one thing in mind that matters today, and the first step toward it.',
    ['Roll the shoulders, open the chest, a first deep breath.', 'Lift your gaze. This day hasn\'t been written yet.', 'One question as you walk: what is today\'s one thing?', 'See the small step you can take this very morning.']],
  energy: ['A walk that wakes and recharges. Deep, strong breathing, a long, determined stride, and a pace that is brisk almost all the way. Good for a slow morning, a tired hour, or before something that takes strength.',
    ['A breath in that widens the chest, and a strong breath out through the mouth.', 'A long, determined stride, a tall back and eyes ahead.', 'Feel the warmth that builds and spreads from the belly.', 'Choose one thing this power goes to today.']],
  joy: ['A light, uplifting walk. Start with a small smile, fall into the rhythm of the music, recall one good moment, and choose who to pass it on to. The pace is brisk and cheerful.',
    ['A small smile, even for no reason, and the step grows light.', 'The steps move with the music, and the arms are free.', 'One good moment, filling the chest again.', 'Choose one person to pass it on to today.']],
  release: ['A walk for unloading what you\'ve been carrying today. The pace rises to let the body release, then comes down. You come back lighter, with empty hands.',
    ['A long breath out through the mouth, and the shoulders drop.', 'Name one thing that weighs on you, and open your hand.', 'What\'s out of your hands stays on the trail.', 'Notice how much lighter the body and the breath feel.']],
  heal: ['The gentlest walk. You move through the body one place at a time, and breathe into whatever is tired or sore. No rush: healing happens at walking pace.',
    ['Feel your feet meet the ground, and move slowly up the body.', 'Find one place that asks for more, and breathe into it.', 'A few steps with a hand on your chest.', 'Every step moves blood, every breath brings air.']],
  connect: ['A walk that brings back a sense of belonging: to the ground under your feet, to what\'s around you, to people, and finally inward. You come back a little less alone.',
    ['The sky, the trees, the people — you walk within it all, as part of it.', 'A few steps beside someone it feels good to be with.', 'A kind wish for someone you\'ve grown distant from.', 'One kind sentence for the one walking here, too.']],
  reset: ['A walk to clear the head. Counting steps and breathing in time with them quiets the thoughts, and in that quiet you choose one intention for the rest of the day.',
    ['Count to ten, and start again. That\'s the whole practice.', 'Breathe in for four steps, out for six.', 'Watch the thoughts pass, and don\'t get in.', 'A word or a short sentence, three times, silently.']],
  thanks: ['A walk that looks for the good that\'s already here. Three things, one in each part of the way: something in the body, one person, and a simple moment from today. The ending is lighter and quicker.',
    ['One thing in the body that works without being asked.', 'One moment with someone who did some good.', 'Something small from today that almost slipped by.', 'Walk with all three, and the step gets lighter.']],
  presence: ['A slow walk that brings you back to here and now, through the senses: touch, sight and hearing, one by one, and then all together.',
    ['Feet on the ground, air on the face.', 'A soft, wide gaze: colour, shape, light and shadow.', 'The farthest sound, and then the nearest.', 'Touch, sight, sound and breath — in a single moment.']],
  goal: ['A walk with a personal coach. Or asks, and the thinking happens while walking: what we really want, why it matters, and what\'s already here. By the end of the walk there is one clear goal, and the first step toward it.',
    ['One question, in no hurry: what do we really want to happen?', 'Going down layer after layer, to the real reason.', 'Counting what already exists: strengths, people, experience.', 'A step small enough to take today.']],
  courage: ['A walk to meet one fear, without running from it. We give it a name, feel it in the body at a brisk pace, understand what it protects, and choose one brave step.',
    ['A fear with a name is already a smaller fear.', 'The fear in the body, and the legs keep walking.', 'Every fear protects something. We can thank it.', 'Not a leap. One small step, with a date.']],
  decide: ['A walk for a dilemma that won\'t close. We say the question simply, walk a month ahead down each path, and listen to what the body feels. The heart chooses, and the head finds the first step.',
    ['The question in one sentence, as simple as possible.', 'A month down the first path: the mornings, the people, the feeling.', 'The same picture, down the second path.', 'The first answer that comes up, and the step after it.']],
  vision: ['A walk of vision. We walk one year ahead, see one day of life there and what changed along the way, and from there write a short letter to the one walking here today.',
    ['The same path, a year later. Something has changed.', 'One day there, from morning to evening.', 'A habit that was built, and one thing left behind.', 'A sentence of encouragement, a sentence of advice, and thanks.']],
  calling: ['A spiritual walk of calling. We quiet the noise, listen to the inner voice, and look for what lights up the heart: what comes into the world through us. By the end of the walk there is a sense of direction, and one step on the way.',
    ['A long breath, and the noise of the day stays behind.', 'A quiet question: what is the inner voice asking for?', 'Moments when time disappeared, and the heart was lit.', 'One small step, in the direction the heart shows.']],
};
export const MED_ORDER = ['release', 'heal', 'connect', 'reset', 'thanks', 'presence'];   // הסבב השבועי
export const MED_ALL = ['deep', 'morning', 'energy', 'joy', ...MED_ORDER];   // כל המסעות, לפי הסדר שבחלונית הבחירה
export const MED_COACH = ['guide', 'guide2', 'goal', 'courage', 'decide', 'vision', 'calling'];   // הליכות הקואוצ'ינג (16.12.2026): לשונית משלהן; לא ב-MED_ALL ולא בסבב השבועי

const L = {
  // המדריך · חלק ב (16.12.2026): ממשיך את חלק א — האנרגיה (אדמה, מים, אש), הלב, הקול והעין השלישית, פרח של אור בקודקוד, מוות ולידה
  med_guide2_open: 'Welcome to the second part of the guide. ... I\'m Or, and once again I\'m the guide. ... In the first part we passed through the gate. ... Now we go further in, deeper. ... To the energy in the body, to the light, and to what lies beyond it.',
  med_guide2_open_b: 'The posture is already familiar. ... The spine is long, like a tree between earth and sky. ... The shoulders are soft, and the heart is open. ... The breath goes down deep, and rises slowly. ... And the steps grow quiet.',
  med_guide2_open_c: 'The gate is still open. ... It was always open. ... We breathe deeply, and pass through it again. ... This time, without stopping at the threshold.',
  med_guide2_p1: 'Now, to the energy. ... We begin at the bottom, at the soles of the feet. ... Feel the earth. ... A deep red warmth rises from it, to the base of the spine. ... Here everything is safe. ... Here there are roots.',
  med_guide2_p1_b: 'The energy rises to the belly. ... Orange, and flowing like water. ... Here live desire, creativity, and joy. ... Let the hips move freely with the walk.',
  med_guide2_p1_c: 'And now, above the navel. ... A yellow fire, like a small sun. ... This is strength. ... Not a strength that fights, but a strength that shines. ... Every breath adds light to it.',
  med_guide2_p2: 'The light rises to the heart. ... Green, and wide, like a forest after rain. ... The heart opens, effortlessly. ... To everything that is here: to the earth, to the trees, to people, and to this body.',
  med_guide2_p2_b: 'From the heart, to the throat. ... Blue, like a clear sky. ... Here lives the true voice. ... Whatever wants to be said can be said now, quietly, inside.',
  med_guide2_p2_c: 'And now, between the brows. ... A deep violet light. ... A third eye, that sees without eyes. ... Just watch. ... Without judging, and without understanding.',
  med_guide2_p3: 'And at the crown of the head, a flower of light opens. ... White, and gold. ... Like sun shutters opening, all at once. ... The light pours in, and fills the whole body.',
  med_guide2_p3_b: 'There is no longer a boundary between inside and outside. ... One consciousness, walking the path. ... And silence.',
  med_guide2_p4: 'Every living thing is born, and dies, and is born again. ... Leaves fall, and become earth. ... And from the earth a new tree grows. ... Inside, too, something old ended today. ... And something new begins.',
  med_guide2_p4_b: 'Slowly, the light gathers into the heart. ... Back to the body, to the steps, to the breath. ... We say our name in the heart. ... And the place where we walk.',
  med_guide2_p4_c: 'And a question to carry home: ... What ended today? ... And what was born?',
  med_guide2_close: 'Slowing down. ... A deep breath, and another. ... Thank you to the earth, to water, to fire, and to air. ... Thank you to the light within. ... And thank you to the body that walked the whole way.',
  med_guide2_close_b: 'The guide doesn\'t end here. ... It continues with every step, with every breath. ... Goodbye, until the next time we pass through the gate.',

  // המדריך (16.12.2026): הפתיחה היא הפרק הראשון של "המדריך" — המדריכה (open), התנוחה (open_b), הכניסה (open_c) — ובסגנון שלו: ההר והעננים, מים ואש, הדרך שאין לה שם, גלגלי האור, התודעה האחת, הזרע, והשם (בקשת בעל המוצר: "חייב להיות רוחני בסטייל המדריך")
  med_guide_open: 'Welcome. ... I\'m Or, and I\'m the guide on this journey. ... A guide doesn\'t lead anywhere new. ... A guide only reminds us of what was always here: the light within, and the path that already knows. ... There\'s nothing to achieve. ... Just walk, listen, and let the music open the door.',
  med_guide_open_b: 'The posture of the guide is a posture of stillness. ... The spine is long, like a tree joining earth and sky. ... The shoulders are soft. ... The heart is open. ... Every step touches the earth like a small prayer. ... And the breath is the bridge.',
  med_guide_open_c: 'And now, the entrance. ... Imagine a gate of light, a few steps ahead of us. ... Behind it, the ordinary world: the names, the lists, the time. ... Ahead of it, the way inward. ... One more deep breath. ... And we pass through the gate.',
  med_guide_p1: 'All things pass. ... The idea that came up, the feeling that arrived, the sound that was heard. ... Like clouds passing over the mountain. ... The mountain doesn\'t hold them, and doesn\'t push them away. ... It simply stays. ... There\'s a mountain like that inside, too. ... Quiet, steady, and ancient.',
  med_guide_p1_b: 'The simple things are the most sacred. ... Water flows down. ... Fire rises up. ... The breath comes in, and the breath goes out. ... Nothing needs improving. ... Everything is already in harmony.',
  med_guide_p1_c: 'Whatever we held on to today can be set down now, beside the path. ... It will wait. ... And in the space that opened, light comes in.',
  med_guide_p2: 'The way that can be named is not the way itself. ... The way itself is silent. ... It is here. ... Before the words.',
  med_guide_p2_b: 'Energy rises from the soles of the feet, through the belly, to the heart, and to the head. ... Wheels of light open, one after another. ... There\'s nothing to do with it. ... Just let it flow.',
  med_guide_p2_c: 'This breath, and the wind in the trees, and the light of the sky. ... One consciousness. ... Looking at itself, through these eyes.',
  med_guide_p3: 'Slowly, the light gathers. ... Like a seed falling into warm earth. ... What opened here is already planted deep. ... It needs no explanation. ... It will grow in its own time.',
  med_guide_p3_b: 'Back to the body. ... The feet, the legs, the arms swinging. ... The body was here all along, and carried the whole journey. ... Life, seed, and life again.',
  med_guide_p3_c: 'And one question for the way back, to carry in the heart: ... What seed was planted today? ... Whatever comes up first is the right one.',
  med_guide_p4: 'We say our name in the heart. ... The place. ... The day. ... We return to the world, and bring a little of the light with us. ... In a step, in a smile, in a kind word.',
  med_guide_p4_b: 'What is the small thing this light wants to do tomorrow? ... Something simple. ... And let it happen.',
  med_guide_close: 'Slowing down. ... A deep breath, and another. ... Thank you to the body that walked. ... Thank you to the breath that never stopped. ... Thank you to the path, and to what was revealed on it.',
  med_guide_close_b: 'The real guide was always inside. ... I only reminded. ... The journey is over, and it goes on. ... With every step, with every breath.',

  // המסע העמוק (16.12.2026): אור מדברת לאורך כל הדרך — משפט בפתיחת כל מקטע, ועד שלושה משפטי המשך (_b, _c) שמתפזרים בתוכו (medFollows)
  med_deep_open: 'Welcome. ... I\'m Or, and I\'ll be with you on this journey from beginning to end. ... This is a long journey inward. ... There\'s nothing to achieve, and nowhere to rush. ... Just walk, and listen. ... The legs know the way. ... And the breath finds its own rhythm, by itself.',
  med_deep_open_b: 'Feel the body walking. ... The weight shifting from one leg to the other. ... The air coming in, and going out. ... The body is the home where the journey begins.',
  med_deep_p1: 'All things pass. ... The thought that just came up has already gone. ... The sound we heard has already faded. ... Even this step is already behind us. ... There\'s no need to hold on to anything. ... Like clouds in the sky, everything comes, and everything goes.',
  med_deep_p1_b: 'What feels heavy can soften now. ... Worry, anger, tiredness. ... No need to push them away. ... Just watch them pass, like scenery from a train window.',
  med_deep_p1_c: 'And between one thought and the next, there\'s a small gap of silence. ... We stay in that gap. ... Another step. ... And another. ... The gap grows wider.',
  med_deep_p2: 'Now we imagine a soft light, in the center of the chest. ... A warm light, the color of sunrise. ... With every breath in, it grows a little. ... And with every breath out, it spreads: to the shoulders, to the arms, to the belly.',
  med_deep_p2_b: 'The light flows down to the legs. ... To the feet touching the earth. ... Every step leaves a trace of light behind it.',
  med_deep_p2_c: 'And now the light rises to the throat, to the face, to the head. ... The whole body glows from within. ... We keep walking inside this light.',
  med_deep_p3: 'Now the boundaries soften. ... Where does the body end, and where does the air begin? ... The earth, the trees, the sky, and this breath. ... All is one. ... Just walking, and letting the silence be.',
  med_deep_p3_b: 'There\'s nothing to search for. ... Everything is already here.',
  med_deep_p4: 'Slowly, slowly, we return. ... Feel the feet again. ... The clothes on the skin. ... The arms swinging at the sides. ... The body is waiting, gladly.',
  med_deep_p4_b: 'We remember our name. ... Our home. ... The people waiting for us. ... Everyday life is waiting, and it looks a little different now.',
  med_deep_p4_c: 'The steps become more solid. ... The light is still here, inside. ... It comes home with us.',
  med_deep_close: 'Slowing down. ... A deep breath, and another. ... Thank you to the body that carried the journey. ... Thank you to the path. ... And thank you to this moment.',
  med_deep_close_b: 'What was found along the way stays. ... We can return to it with every step, with every breath. ... The journey is over. ... And the path goes on.',

  // כללי
  med_hello: 'Hello. I\'m Or. ... On this walk there is nowhere to get to. ... Eyes open, a soft gaze, and your attention on the path. ... I\'ll say a little, and leave plenty of silence. ... Let\'s begin to walk.',
  // משפט היכרות קצר — לכפתור "לשמוע אותה" בשאלון ההיכרות (בעל המוצר ביקש קצר בהרבה ממשפט הפתיחה)
  med_hi: 'Hello, I\'m Or. ... We\'ll walk together, step by step.',
  med_done: 'The walk is over. ... Stand still for a moment, and take one deep breath. ... Whatever you found on the way stays with you.',
  med_a1: 'Come back to your steps. ... One foot, and then the other.',
  med_a2: 'If your thoughts wandered off, that\'s fine. ... Come back gently to the breath.',
  med_a3: 'Soft shoulders. ... A loose jaw. ... Keep going.',
  med_a4: 'One deep breath in. ... And a long breath out.',
  // הכוונת קצב (25.11.2026): גם במדיטציה שומרים על קצב ההליכה — במשפטים מנחים ומרגיעים, ולעיתים רחוקות (לפי ה-GPS; views/run.js)
  med_pace_up: 'You can pick it up a little. ... A slightly longer step, and the breath stays calm.',
  med_pace_easy: 'Now slow down. ... There is nowhere to rush to. ... Let the step soften.',
  med_pace_hold: 'That\'s too fast for this part. ... Ease off a little, and keep the breath comfortable.',
  med_pace_good: 'This pace is good. ... Stay in it, without effort.',
  med_no_gps: 'I can\'t see your pace right now. ... Keep walking by feel, and that is perfectly fine.',

  // המסע בשלבים: פתיחה, סוף כל שלב, וסוף המסע
  med_j_begin: 'The journey begins. ... Four stages lie ahead: arriving, release, deepening, and integration. ... There is no need to hurry. ... Every walk is one step in the journey. ... We begin from wherever we are today.',
  med_j_s1: 'The arriving stage is complete. ... The body knows the path now, and the breath has found its rhythm. ... Now it is possible to start putting things down. ... The next stage is release.',
  med_j_s2: 'The release stage is complete. ... Something heavy was left behind, on the path. ... There is more room inside now. ... The next stage goes deeper. ... Deepening.',
  med_j_s3: 'The deepening stage is complete. ... The walks grew longer, and the step grew stronger. ... What was found on the way already belongs to life itself. ... One stage remains. ... Integration.',
  med_j_done: 'The journey is complete. ... One moment to stop, and look back at the path. ... All those steps were taken, one by one. ... The body is stronger, and the mind is quieter. ... What was built here stays. ... And a new journey can begin.',
  // אנרגיה
  med_energy_open: 'This walk wakes you up. ... We start slowly, but not for long. ... There is far more power in this body than it seems right now. ... On this walk, we switch it on.',
  med_energy_p1: 'A breath that wakes. ... A deep breath in through the nose, until the chest widens. ... And a strong breath out through the mouth. ... Again. ... With every breath in, energy comes in. ... With every breath out, tiredness leaves.',
  med_energy_p2: 'Now the step. ... A little longer, a little more determined. ... The legs push the ground back. ... The arms are working. ... The back is tall, and the eyes look ahead. ... This is how someone walks who knows where they are going.',
  med_energy_p3: 'Feel the warmth building in the body. ... It starts in the belly, and spreads. ... This is the power. ... It does not come from outside. ... It was here all along, waiting for movement.',
  med_energy_p4: 'And now, ask: where does this power go today? ... One thing that takes energy. ... See it getting done, with ease. ... And keep walking, at full pace.',
  med_energy_close: 'Slowing down, but the energy stays. ... A deep breath. ... The body is awake, warm, and ready. ... Leave here with strength.',
  // שמחה
  med_joy_open: 'This is a walk of joy. ... Not a big joy. ... A small joy, of movement. ... Start walking, and let the body lead.',
  med_joy_p1: 'Begin with a small smile. ... Even for no reason. ... The face softens, and the eyes open. ... The body takes the hint. ... The step grows lighter, almost by itself.',
  med_joy_p2: 'Now fall into the rhythm. ... The steps move with the music. ... The arms swing freely. ... The shoulders move a little. ... No one is watching. ... It is fine to enjoy walking.',
  med_joy_p3: 'Recall one good moment. ... A laugh, a meeting, a small win. ... See it again, in detail. ... And let its feeling fill the chest. ... It belongs to this moment too.',
  med_joy_p4: 'This joy wants out. ... Who can it be passed on to today? ... A kind word, a short message, a smile to a stranger. ... Choose one. ... And keep walking, light and quick.',
  med_joy_close: 'Slowing down. ... A deep breath, and the smile stays. ... A small joy, built step by step. ... It goes on from here.',
  // בוקר
  med_morning_open: 'Good morning. ... This walk opens the day. ... Start slowly, the body is still waking up. ... No need to hurry into the day. ... It will wait.',
  med_morning_p1: 'Wake the body, part by part. ... Roll your shoulders. ... Open your chest. ... One deep breath, all the way down. ... The body wakes at its own pace.',
  med_morning_p2: 'Lift your gaze to the light. ... Morning is a clean start. ... What happened yesterday stays in yesterday. ... This day hasn\'t been written yet.',
  med_morning_p3: 'Now a little faster. ... And as you walk, one question: what is the one thing that matters today? ... Not a list. ... One thing. ... Let it come up on its own.',
  med_morning_p4: 'And now see the first step toward that thing. ... A small step, one you can take this morning. ... Your legs are already walking. ... The day can start walking too.',
  med_morning_close: 'Slow down. ... A deep morning breath. ... The body is awake, the head is clear, and the intention is set. ... Have a good day.',

  // שחרור
  med_release_open: 'This walk is about release. ... Start slowly, at an easy pace. ... Notice what your body is holding right now. The shoulders, the jaw, the belly. ... Don\'t change anything. Just notice.',
  med_release_p1: 'With every exhale, something small drops away. ... Breathe in through the nose. ... And a long breath out through the mouth. ... Your shoulders drop away from your ears. ... Your arms swing freely. ... Every step leaves something behind.',
  med_release_p2: 'There is one thing you\'ve been carrying since this morning. ... A thought, a conversation, a worry. ... Give it a name, silently. ... Now imagine it resting in the palm of your hand. ... And on the next step, the hand opens.',
  med_release_p3: 'Nothing needs solving right now. ... The path isn\'t asking for answers. ... It only asks for the next step. ... Whatever is out of your hands can stay here, on the trail.',
  med_release_p4: 'Notice how much lighter the body feels now. ... The breath is wider. ... The step is softer. ... This is what happens when you stop holding on.',
  med_release_close: 'Slow down. ... A deep breath in, and one last long breath out. ... What was released is released. ... Head home with empty hands.',

  // ריפוי
  med_heal_open: 'This walk is about healing. ... Start slowly. ... This body carries us every day, and asks for nothing. ... On this walk, we listen to it.',
  med_heal_p1: 'Begin with the soles of your feet. ... Feel them meet the ground. Heel, sole, toes. ... Then move up slowly. The ankles. The knees. The thighs. ... Each place gets one moment of attention.',
  med_heal_p2: 'There is one place in the body asking for more. ... Somewhere tired, or sore, or tight. ... Don\'t fight it. ... Breathe into it, as if the breath reaches exactly there. ... And on the exhale, it softens a little.',
  med_heal_p3: 'Now the heart. ... One hand can rest on your chest for a few steps. ... There are things waiting to heal there too. ... No rush. ... Healing happens at walking pace, not at running pace.',
  med_heal_p4: 'The body knows how to heal. ... It is doing it now, as you walk. ... Every step moves blood, every breath brings air. ... You can trust it.',
  med_heal_close: 'Slow down. ... One kind word to your body, silently. ... Thank you for carrying me today. ... Go gently into the rest of the day.',

  // חיבור
  med_connect_open: 'This walk is about connection. ... Start slowly. ... Feel the ground beneath your feet. ... It holds every step, without conditions.',
  med_connect_p1: 'Lift your gaze a little. ... The sky, the trees, the houses, the people. ... All of it is alive around you right now. ... There is nothing to do. ... Just walk within it, as part of it.',
  med_connect_p2: 'Think of one person it feels good to be with. ... See their face. ... For a few steps, walk as if they were here, step beside step. ... And send them, silently, one kind sentence.',
  med_connect_p3: 'And now, someone you have grown distant from. ... No judging, no fixing. ... Just wish them well, silently. ... That is enough. ... Something inside settles when you do.',
  med_connect_p4: 'And finally, a connection inward. ... The one who is walking here now. ... With everything that happened today, and everything still to come. ... The one walking here deserves one kind sentence too.',
  med_connect_close: 'Slow down. ... The ground, the world around, the people, and the heart. ... All of it is connected, even when we don\'t notice. ... Head home a little less alone.',

  // איפוס
  med_reset_open: 'This walk is about a reset. ... Start slowly. ... The head is full. That\'s fine. ... On this walk we let it empty out, little by little.',
  med_reset_p1: 'Count your steps, up to ten. ... One, two, three. ... When you reach ten, start again. ... And if you lose count on the way, start again from one. ... No frustration. ... That is the whole practice.',
  med_reset_p2: 'Now the breath and the steps together. ... Breathe in for four steps. ... Breathe out for six. ... The exhale is longer than the inhale. ... That\'s how the body learns it can settle.',
  med_reset_p3: 'Thoughts pass like cars on a road. ... You see them, and you don\'t get in. ... Every thought that arrives, passes. ... And only the step remains.',
  med_reset_p4: 'The head is quieter now. ... In this quiet, choose one thing. ... One intention for the rest of the day. ... A single word, or a short sentence. ... Say it silently three times.',
  med_reset_close: 'Slow down. ... A deep breath. ... The intention you chose carries on from here. ... Begin the rest of the day afresh.',

  // הודיה
  med_thanks_open: 'This walk is about gratitude. ... Start slowly. ... We\'re not looking for big things. ... The small things are what hold the day together.',
  med_thanks_p1: 'The first thing: something in the body that works. ... Legs that walk. Eyes that see. A heart that beats without being asked. ... Choose one, and say thank you for it, silently.',
  med_thanks_p2: 'The second thing: one person. ... Someone who did some good, today or long ago. ... Remember one moment with them. ... And let the thanks spread through your chest, like warmth.',
  med_thanks_p3: 'The third thing: something simple from today. ... A cup of coffee, the light, a kind word, a quiet moment. ... Something that almost slipped by unnoticed. ... Notice it now.',
  med_thanks_p4: 'Three good things are walking here now. ... The body, the person, and the moment. ... When you look for good, you find it. ... And when you find it, the step gets lighter.',
  med_thanks_close: 'Slow down. ... One last thank you, for this walk. ... For this time. ... Head home with a full heart.',

  // נוכחות
  med_presence_open: 'This walk is about presence. ... Start slowly. ... Most of the day we are somewhere else: in what was, or in what will be. ... On this walk, we come back here.',
  med_presence_p1: 'Begin with touch. ... Feet on the ground. Clothes on the skin. Air on the face. ... Warm or cool. ... The body feels this moment before the head thinks about it.',
  med_presence_p2: 'Now sight. ... A soft, wide gaze. ... One colour that stands out. ... One shape you hadn\'t seen before. ... Light and shadow on the path. ... Just see, without naming.',
  med_presence_p3: 'And now hearing. ... The farthest sound you can hear. ... Then the nearest. ... Your steps. Your breath. ... Every sound is happening now, in this moment only.',
  med_presence_p4: 'And now everything together. ... Touch, sight, sound, and breath. ... This is the only moment that truly exists. ... And you are already in it. ... There is nothing to add.',
  med_presence_close: 'Slow down. ... One breath, with your full attention. ... This presence is always available. ... A single step is enough to come back to it.',

  // קואוצ'ינג עם אור (16.12.2026): משפט פתיחה לכל חלק + שאלת המשך (_b) שנאמרת באמצע החלק, ואחריה שקט ארוך לחשוב בזמן ההליכה
  // מטרה
  med_goal_open: 'This walk is about a goal. ... Start slowly. ... Today we\'re not chasing anything. ... We choose one thing, and set out with it.',
  med_goal_p1: 'A first question, and it\'s in no hurry. ... What do we really want to happen? ... Not what we should want. ... What we want. ... Let the answer rise, while the legs keep walking.',
  med_goal_p1_b: 'If a few things came up, choose one. ... The one that makes the heart jump a little.',
  med_goal_p2: 'Now we ask: why does it matter? ... And again: and why does that matter? ... Each why goes one layer deeper. ... Until we reach something we can feel in the body.',
  med_goal_p2_b: 'This is the fuel of the goal. ... When it gets hard, come back to this answer.',
  med_goal_p3: 'And what\'s already here? ... A talent, someone who\'ll help, experience from a time before. ... No goal starts from zero. ... Every few steps, count one more thing that already exists.',
  med_goal_p3_b: 'And what might get in the way? ... One thing. ... And what we\'ll do when it comes.',
  med_goal_p4: 'And now the first step. ... Small enough to take today, or tomorrow morning. ... See it clearly: where, when, and for how long. ... This step is already the beginning.',
  med_goal_p4_b: 'Say it silently, in one sentence. ... And again. ... Now it\'s a decision.',
  med_goal_close: 'Slow down. ... A deep breath. ... One goal, one reason, and a first step. ... That\'s all it takes to begin.',
  // אומץ
  med_courage_open: 'This walk is about courage. ... Start slowly. ... Courage isn\'t the absence of fear. ... Courage is walking, even when fear walks alongside.',
  med_courage_p1: 'There\'s something that\'s been put off for a while. ... A conversation, a decision, a step. ... We ask quietly: what\'s scary there? ... Give the fear a name, in one word. ... A fear with a name is already smaller.',
  med_courage_p1_b: 'What\'s the worst that could happen? ... And if it does, how would we cope?',
  med_courage_p2: 'Now pick up the pace. ... And notice: where does the fear sit in the body? ... In the chest, the belly, the throat. ... We don\'t chase it away. ... We breathe into it, and keep walking.',
  med_courage_p2_b: 'The step is strong, and the breath is deep. ... The fear is here, and the legs are still walking. ... The body learns it can move like this too.',
  med_courage_p3: 'Every fear is trying to protect something. ... Dignity, safety, the heart. ... We ask: what is this fear protecting? ... We can thank it. ... And decide that this time, we keep going anyway.',
  med_courage_p3_b: 'What would we do differently, if the fear were half as big?',
  med_courage_p4: 'And now one brave step. ... Not a leap. ... One small step, toward what scares us. ... A message, a question, a meeting. ... Choose it, and decide when.',
  med_courage_p4_b: 'Notice how it feels to choose courage. ... It feels exactly like this.',
  med_courage_close: 'Slow down. ... A long breath. ... The fear is still here, but it no longer leads. ... Courage is built in steps, just like this walk.',
  // החלטה
  med_decide_open: 'This walk is about a decision. ... Start slowly. ... There\'s a question waiting for an answer. ... It doesn\'t need an answer right now. ... Just walk with it.',
  med_decide_p1: 'Say the question silently, in one sentence. ... As simple as possible. ... Sometimes, when the question is clear, half the answer is already here.',
  med_decide_p1_b: 'And what happens if we don\'t decide at all? ... That\'s a decision too.',
  med_decide_p2: 'Now we walk down the first path. ... Imagine it\'s already been chosen. ... A month goes by. ... What do the mornings look like? ... What does the body feel? ... Just notice.',
  med_decide_p2_b: 'Lightness, or heaviness? ... The body knows before the head.',
  med_decide_p3: 'And now the second path. ... The same picture, a month later. ... The mornings, the people, the feeling. ... Compare quietly, without judging.',
  med_decide_p3_b: 'Which path brings us closer to who we want to be? ... Not to what\'s easy. ... To who we want to be.',
  med_decide_p4: 'And now, without thinking too much. ... If we had to choose this very moment, what does the heart choose? ... The first answer that comes up. ... Usually, it was already there.',
  med_decide_p4_b: 'And what\'s the first step on the chosen path? ... Something small, that can be done today.',
  med_decide_close: 'Slow down. ... A deep breath. ... Even if the decision isn\'t settled yet, it\'s closer. ... The walk did its part.',
  // חזון
  med_vision_open: 'This walk is about vision. ... Start slowly. ... Today we walk one year ahead. ... And from there, we write a letter to the one walking here today.',
  med_vision_p1: 'Imagine: a year has passed. ... The same path, the same walk. ... But something has changed. ... The gaze is calmer, and the step more certain. ... Let the picture come into focus.',
  med_vision_p1_b: 'Where are we? ... And who is alongside?',
  med_vision_p2: 'Now one day from that year. ... From morning to evening. ... What\'s the work? ... What\'s done just for joy? ... Who\'s at the dinner table? ... See the details.',
  med_vision_p2_b: 'What\'s the happiest thing in that day? ... Stay with it for a few steps.',
  med_vision_p3: 'And what changed along the way? ... One habit that was built. ... One thing that was let go. ... One brave decision. ... Look back from that year, and see the path.',
  med_vision_p3_b: 'What was the moment when everything started to move?',
  med_vision_p4: 'And now the letter. ... From the one who is a year ahead, to the one walking here today. ... What does it say? ... One sentence of encouragement. ... One sentence of advice. ... And thanks, for the step that starts today.',
  med_vision_p4_b: 'Keep this sentence. ... It can be written down on the phone, once the walk is over.',
  med_vision_close: 'Slow down. ... A deep breath. ... This year starts now, with this step. ... And the letter is already on its way.',
  // ייעוד — רוחנית יותר, בסגנון המסעות (16.12.2026)
  med_calling_open: 'This walk is about calling. ... Start slowly. ... Inside each of us is a quiet voice that knows where the path is going. ... Today we walk to hear it.',
  med_calling_p1: 'First, we quiet down. ... Each breath out lets go of another layer of noise. ... The lists, the worries, all that still needs doing. ... The steps grow soft, and the breath grows long. ... What remains is the quiet underneath.',
  med_calling_p1_b: 'In this quiet, there\'s no need to understand anything. ... Just to be, and to walk.',
  med_calling_p2: 'Now we ask quietly, inward: what is the inner voice asking for? ... Not what the head is planning. ... What rises from within, slowly. ... A word, an image, a feeling. ... Let it come, without hurrying.',
  med_calling_p2_b: 'If an answer came up, listen to it a little longer. ... And if not, the quiet is an answer too.',
  med_calling_p3: 'And now we remember moments when time disappeared. ... Something that was done, and the heart was lit. ... As if something bigger flowed through us. ... That\'s where the calling hides.',
  med_calling_p3_b: 'What is the gift that comes into the world through these hands, through this heart? ... Stay with the answer for a few steps.',
  med_calling_p4: 'And now one step on the way. ... There\'s no need to know the whole path. ... Only the next step, in the direction the heart shows. ... Something small, that can be done this week.',
  med_calling_p4_b: 'Feel the direction in the body. ... It was always here. ... Today, it\'s heard.',
  med_calling_close: 'Slow down. ... A deep breath. ... The inner voice keeps walking with us. ... It\'s enough to quiet down, and listen.',
};
export const MED_LINES = L;
export const MED_ANCHORS = ['med_a1', 'med_a2', 'med_a3', 'med_a4'];
export const MED_PACE = { up: 'med_pace_up', easy: 'med_pace_easy', hold: 'med_pace_hold', good: 'med_pace_good', blind: 'med_no_gps' };
// המשפט של כל מקטע במסע: i = מספר המקטע (0 = חימום, 1–4 = חלקי ההליכה, 5 = סיום)
export const medLine = (journey, i) => `med_${journey}_${['open', 'p1', 'p2', 'p3', 'p4', 'close'][i]}`;
// משפטי ההמשך של מקטע (16.12.2026): בקואוצ'ינג — שאלה אחת במחצית החלק (_b); במסע העמוק — עד שלושה (_b, _c, _d), מפוזרים שווה בתוך המקטע.
// [] / null כשאין (המסעות האחרים)
export const medFollows = (journey, i) => { if (!(i >= 0 && i <= 5)) return []; const out = []; for (const x of ['b', 'c', 'd']) { const k = `${medLine(journey, i)}_${x}`; if (!L[k]) break; out.push(k); } return out; };
export const medFollow = (journey, i) => medFollows(journey, i)[0] ?? null;
