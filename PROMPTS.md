# Nano Banana prompt pack — Maison Delphine (soft feminine luxury / editorial high-fashion)

Generate **one chat session per model** so the face stays consistent. Paste the STYLE BLOCK at the top of every prompt.
Export as WebP (or JPG), save into `public/images/...` with the exact filenames below, then set `IMG_EXT` in `src/content.ts`.

## STYLE BLOCK (paste first, every time)

```
High-fashion editorial photograph in the style of a luxury print magazine, shot on a medium-format camera, 85mm lens,
shallow depth of field. Soft diffused natural window light, gentle shadows, a dreamy but sharp look.
Colour palette: porcelain white, blush pink, dusty rose, mauve, warm champagne, deep mulberry accents.
Natural skin with visible texture and pores, no plastic retouching, subtle film grain, elegant minimalist styling,
graceful relaxed posture, serene confident expression. No text, no logos, no watermark, no jewellery clutter.
A fictional adult woman model who does not resemble any real person.
```

## 1. Roster portraits — 4:5 (1024x1280) → `public/images/models/<slug>.webp`

Framing: head to waist, eyes slightly off-camera, seamless soft backdrop. Six models, deliberately varied.

| slug     | prompt (after STYLE BLOCK)                                                                                                                                                                  |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| aurelia  | Model "Aurelia": late 20s, fair porcelain skin, sleek dark-brown hair in a low chignon, high cheekbones, wearing a structured ivory silk blazer with bare collarbones, pale blush backdrop. |
| mireille | Model "Mireille": mid 20s, olive skin, voluminous dark curls, soft rose lip, wearing a draped dusty-rose satin top, small pearl earrings, warm cream backdrop.                              |
| soraya   | Model "Soraya": late 20s, South Asian, warm brown skin, long glossy black hair centre-parted, soft smoky eye, wearing a mauve silk high-neck dress, champagne backdrop.                     |
| imani    | Model "Imani": mid 20s, deep brown skin, short sculpted crop haircut, luminous glow, wearing a cream tailored coat, gold huggie earrings, soft rose-beige backdrop.                         |
| linh     | Model "Linh": mid 20s, East Asian, light skin, sleek chin-length bob with a soft fringe, minimalist makeup, wearing an oatmeal fine-knit turtleneck, pale stone-pink backdrop.              |
| elara    | Model "Elara": early 20s, freckled fair skin, wavy auburn hair loose over one shoulder, wearing a pearl-white slip dress, blush-pink backdrop.                                              |

Follow-ups: attach the approved image and say "keep the exact same face, hair and features".

## 2. Campaign looks — 3:4 (1200x1600) → `public/images/looks/look-0N.webp`

Full body, model centred and walking or posing, **perfectly flat seamless backdrop in the exact hex colour** (Liquid Drag blends the photo into that colour). Add to each: "full-body shot, flat seamless backdrop colour <hex>, no floor line, no props, no shadows on the background".

1. `look-01` — backdrop `#ecd3cd` (blush). Model in a sculptural blush-pink tulle gown, soft movement in the skirt.
2. `look-02` — backdrop `#cdb3b6` (mauve). Model in a deep mulberry satin slip dress with long gloves, poised and still.
3. `look-03` — backdrop `#e6d5bd` (champagne). Model in a champagne tailored trouser suit, silk blouse open at the collar, confident stride.
4. `look-04` — backdrop `#efe6dc` (ivory). Model in an oversized ivory trench coat with a belted waist and pointed heels.

## 3. The Label (fashion collection) — 4:5 (1024x1280) → `public/images/label/piece-0N.webp`

Clean product-editorial: one model, garment as the hero, soft blush/porcelain backdrop, three-quarter length. Use Aurelia/Mireille/Elara as reference so the roster faces repeat.

1. `piece-01` — The Aurore Gown: floor-length blush silk-tulle gown with a fitted bodice and a soft cloud skirt, bare shoulders.
2. `piece-02` — The Soirée Slip: bias-cut mulberry satin slip dress with thin straps, liquid drape, light catching the folds.
3. `piece-03` — The Delphine Coat: oversized ivory wool-crepe coat, sharp shoulders, belted, worn over a simple dress.
   Also useful: a close-up fabric detail shot of each (square) for later sections.

## 4. Hero (optional) — 16:9 and 9:16 video, free tools (Kling / Hailuo / Luma / Pika credits)

Animate approved stills, 5–6 s, subtle:

- "Slow cinematic push-in, hair and fabric drifting in a soft breeze, she blinks and turns her gaze to camera, lighting unchanged, no cuts."
  Compress to H.264 MP4 under 3 MB and save a JPG poster frame.
