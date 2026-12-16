"""איורי ששת המסעות של "מדיטציה בתנועה" (אור) — נוצרים ב-ElevenLabs (Gemini Flash Image), 9:16.
שימוש: python3 tools/gen_med_art.py [מזהי מסעות]   ← assets/_src/med/<מסע>.png ; אחר כך tools/build_med_art.py"""
import os, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(__file__))
import el

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "_src", "med")
STYLE = ("Sacred visionary psychedelic illustration, painterly digital art with fine luminous linework and soft glowing gradients, "
         "deep indigo and violet night tones with warm gold, rose and turquoise light, subtle sacred-geometry patterns woven into the scene, "
         "ethereal, spiritual, serene and uplifting, highly detailed, elegant composition with the main subject in the upper-middle and calm open space below. "
         "Vertical poster format. Absolutely no text, no letters, no symbols of any religion, no logos, no watermark.")
ART = {
    # שתי ההליכות המעוררות
    "energy": "A person striding powerfully forward on a mountain ridge path at sunrise, strong confident posture, a blazing core of golden-orange light glowing in their belly and chest and streaming out through the limbs like flames and lightning, dynamic swirling ribbons of fire-coloured and turquoise energy trailing behind them, sparks and rays, a huge bright sun mandala ahead. Vibrant, powerful, awakening. Theme: energy, inner power. ",
    "joy": "A person walking with a light dancing step, arms loosely open and head slightly raised, smiling, through a meadow bursting with colourful flowers at bright golden hour, butterflies, small birds and playful swirls of rainbow-coloured light spinning around them, glowing confetti-like petals in the air, a radiant warm sky with soft mandala patterns. Bright, playful, uplifting colours. Theme: joy, lightness. ",
    # מדיטציות בוקר (בישיבה) ולילה (בשכיבה)
    "wake": "A person sitting cross-legged in calm meditation on a hilltop at sunrise, seen from behind, tall relaxed spine, hands resting on the knees, a huge soft rising sun in front of them with rays like petals, morning mist in the valleys, small birds of light, fresh awakening energy flowing up the body as glowing lines. Theme: waking up, morning meditation. ",
    "intent": "A person sitting in meditation at dawn holding a single small bright star of light gently between their open hands at heart level, a clear calm sky with one glowing path of light leading from the star to the horizon, minimal, focused and clear, concentric rings of soft light. Theme: one clear intention for the day. ",
    "quiet": "A perfectly still mirror-like lake at night under a deep starry sky, a person lying peacefully on their back on a small wooden raft floating in the middle, seen from above at an angle, single soft rings of light spreading slowly on the dark water like gentle ripples and fading, a faint crescent moon reflected in the water, a few fireflies, total silence and calm, very dark, soft indigo and violet colours. Theme: a quiet mind, night meditation. ",
    "sleep": "A person lying peacefully on their back on a soft bed of moss and clouds under a vast deep-blue night sky full of stars, a large gentle crescent moon, slow glowing waves of light drifting over the body like a blanket, sleeping flowers, total stillness and safety, very dark, soft and calm colours. Theme: peaceful sleep, night meditation. ",
    "morning": "A person walking on a path toward a huge radiant rising sun at dawn, arms slightly open, the first golden rays spreading across a wide sky as the last stars fade, dew sparkling on the grass, birds of light taking off, a soft sun mandala around the sunrise, fresh awakening energy. Theme: morning, a new day beginning. ",
    "release": "A silhouette of a person walking away on a winding path at dawn, open hands at their sides, while hundreds of glowing leaves, feathers and small birds of light lift off from their shoulders and dissolve into a vast luminous sky; flowing ribbons of wind and light. Theme: letting go, release. ",
    "heal": "A translucent human figure walking calmly, the body filled with a soft golden-green light that flows like rivers through it, a glowing lotus-like bloom of warm light at the heart, healing water and tender plants growing along the path at their feet, gentle rain of light. Theme: healing. ",
    "connect": "A person walking barefoot on a path whose footprints grow glowing roots into the earth, shimmering threads of light connecting their heart to trees, birds, distant houses, stars and other small walking figures on the horizon, forming one great web of light. Theme: connection, belonging. ",
    "reset": "A person walking along the still shore of a perfectly calm mirror-like lake at first light, one single ripple circle expanding on the water, a clear empty sky with one bright morning star, minimal, spacious and quiet, concentric circles of soft light like a fresh beginning. Theme: reset, clear mind. ",
    "thanks": "A person walking through a field at golden sunset with open raised palms, three radiant floating lanterns of warm light rising from their hands, golden wheat, blossoms and fireflies glowing all around, a huge warm sun mandala in the sky. Theme: gratitude. ",
    "presence": "A person walking slowly on a forest path fully awake to the moment, every leaf, dewdrop, stone and ray of light rendered in vivid shimmering detail around them, a soft aura around the figure, time standing still, floating particles of light, a large open luminous eye-like sun shape made of petals in the sky. Theme: presence, here and now. ",
    # קואוצ'ינג עם אור (16.12.2026)
    "goal": "A person walking with calm determination up a gentle winding mountain path at golden morning light, looking toward a single bright star of light glowing above a distant peak, a soft luminous thread of light connecting their heart to that star, small glowing stepping stones lighting up just ahead of their feet one by one, clear wide sky. Theme: a goal, focus and a first step. ",
    "courage": "A person walking steadily forward through a narrow canyon of tall dark swirling smoke-like shadows that part and fade as they step, a warm flame of golden-orange light glowing in their chest and lighting the path ahead, the canyon opening onto a bright sunrise valley beyond, strong upright posture. Theme: courage, walking through fear. ",
    "decide": "A person standing at a fork in a forest path at dawn, two glowing paths of different soft colours (turquoise and gold) branching away into a luminous forest, one hand resting on their heart, a gentle beam of light from their heart softly touching one of the paths, calm still air, fireflies. Theme: a clear decision from the heart. ",
    "vision": "A person walking on a long luminous path that stretches far ahead toward a radiant horizon where a translucent glowing future version of the same figure waits with open arms, both figures the same ordinary person in simple modern outdoor walking clothes (t-shirt, trousers, sneakers), no robes, no halo, a softly glowing paper letter of light floating between them carried by small birds of light, a vast sky with a large calm sun mandala. Theme: vision, a letter from one year ahead. ",
    # ייעוד — רוחנית יותר (16.12.2026)
    "deep": "A person walking slowly along a high quiet path at night under a vast cosmic sky, seen from behind and small in the landscape, simple modern outdoor clothes, their body softly glowing with warm golden inner light, the light dissolving gently into a spiral galaxy and flowing aurora of violet, indigo and gold above, mandala-like sacred geometry faintly woven into the stars, mountains and a calm lake reflecting the sky, profound stillness and oneness. Theme: a deep spiritual inner journey, oneness with everything. ",
    "guide2": "A person walking slowly on a quiet path at night under a vast psychedelic cosmic sky, seen from behind, simple modern outdoor clothes, seven softly glowing points of colored light along their spine from red at the base through orange, yellow, green, blue and violet, a radiant white and golden lotus of light opening above their head, the light spilling down over the body, fallen autumn leaves on the path turning into glowing earth and a young luminous tree sprouting beside it, swirling aurora and sacred geometry in the sky. Theme: energy rising, a flower of light, death and rebirth. ",
    "guide": "A person walking calmly at dusk along a sandy desert path through soft red canyon walls, seen from behind, simple modern outdoor clothes, a small warm orb of golden light floating a few steps ahead of them like a gentle guide, the path leading toward a tall glowing gateway made of light and faint sacred geometry, violet and amber sky with first stars, flowing psychedelic aurora ribbons, peaceful and mystical. Theme: a guided spiritual journey, the guide, the posture, the entrance. ",
    "calling": "A person walking slowly and peacefully along a quiet mountain ridge at twilight, soft downward gaze, one hand resting on the heart, a gentle luminous inner light glowing in their chest and sending one soft ray of light forward that lights a winding path toward a distant radiant horizon, faint sacred geometry and stars in a deep violet sky, profound stillness, simple modern outdoor clothes. Theme: listening to the inner voice, a calling. ",
}

def run(k):
    gid = el.create("image", {"model_id": "gemini-3.1-flash-image", "resolution": "2K", "aspect_ratio": "9:16", "prompt": ART[k] + STYLE})
    r = el.wait("image", gid)
    el.download(r["content_url"], os.path.join(OUT, f"{k}.png"))
    return k

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(3) as ex:
        print(list(ex.map(run, sys.argv[1:] or list(ART))))
