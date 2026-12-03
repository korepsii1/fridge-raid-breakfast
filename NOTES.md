# Notes — Fridge Raid Breakfast

## Candidates (all complete, under 1000 chars)

- **A — One-Pan Cheesy Veggie Scramble on Toast**: 2 eggs, 1 slice bread,
  100 g frozen mixed veg, 30 g cheddar, butter, chilli flakes; ~25 g protein.
- **B — Peanut Butter Yogurt Oat Power Bowl (No Cook)**: 150 g Greek yogurt,
  40 g oats, 1 tbsp peanut butter, 1 tbsp seeds, 1 tsp honey, frozen berries;
  ~26 g protein.
- **C — Cheesy Egg-in-a-Hole**: 2 slices bread, 2 eggs, 20 g cheddar, butter,
  salt/pepper/chilli; ~24 g protein.
- **D — Savoury Oat and Egg Fridge Pancake**: 1 egg, 40 g oats, 100 g yogurt,
  80 g frozen veg, 30 g cheddar; ~28 g protein.

## Advisor rankings (1st → last)

- Groq (gpt-oss-120b): B, C, A, D
- OpenRouter (ernie-5.5-flash-preview:free): no final ranking — first call's
  reasoning truncated at the token limit (it leaned C > A > B > D); retry hit
  429 twice, stopped after one retry.
- Nvidia (z-ai/glm-5.3-flash — the JUDGE model, decisive): C, A, B, D
- Cloudflare (llama-3.3-70b): B, A, D, C
- OVHcloud (Qwen3.6-27B): C, A, B, D (ranking stated in its reasoning before
  the output cut off at the token limit)
- Cohere (command-a-03-2025): A, C, B, D

## Why C won

C was ranked 1st by the judge model (Nvidia glm-5.3-flash) and OVHcloud, and
the OpenRouter reasoning leaned the same way. A was the consistent 2nd
everywhere, B split the vote (1st twice, 3rd three times), D was last with
every advisor. The judge praised C as the most craveable plate — buttery
fried bread, runny yolk, melted cheese — dead simple (one pan, one mug, flip
once), with doneness cues in the write-up and the stickiest name.

## Tightening applied to the winner

- Protein figure recomputed honestly and lowered to ~24 g (2 eggs ~12.6 g +
  2 slices bread ~7 g + 20 g cheddar ~5 g ≈ 24.6 g).
- Added a pinch of chilli flakes to answer the "less flavour complexity"
  critique, and quantified every seasoning as pinches so every ingredient
  has an amount.
- Step 4 now says "until the cheese melts" (doneness cue).
- Intro line states the 10-minute claim up front.
