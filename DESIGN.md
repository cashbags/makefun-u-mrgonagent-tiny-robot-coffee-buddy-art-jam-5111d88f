# DESIGN — Tiny Robot Coffee Buddy Art Jam

## The picture

Title: "Two hands, one warm cup: a tiny cream-and-teal robot buddy
hugs its morning coffee."

One tiny robot fills the frame, standing front-on, holding a
steaming coffee cup with both hands at chest height. Round cream
head, two big dark eyes with small white highlights, a small warm
smile, a thin antenna tipped with a glowing amber bead. Its body is
cream with soft teal panels on the shoulders, belly and feet, and a
warm brown mug with a teal band. The background is a plain warm
cream, with only three faint coffee beans and two small pale hearts
drifting far behind the robot. No text, no logos, no extra
characters, no clutter.

## Against each point of the judge's brief

1. **Tiny robot with a coffee cup as the clear subject.** The
   robot is the only character and it fills most of the square; the
   cup sits dead centre at chest height, gripped by both hands, with
   a visible wisp of steam rising from it. At a glance — and at 128
   px, checked before shipping — the read is still "small robot,
   coffee cup". Nothing else in the frame competes: the beans and
   hearts are tiny, pale and pushed to the edges.
2. **Warm and expressive character.** The face does the work: two
   large round eyes with bright highlights look straight at the
   viewer, and the small curved smile is the only mouth the picture
   needs. The pose sells the warmth too — both hands wrapped around
   the mug the way someone cradles a hot drink on a cold morning,
   shoulders slightly rounded in. The palette is warm on purpose:
   cream, honey amber and warm brown, with teal only as the cool
   accent that makes the robot read as a machine without making it
   feel cold. The amber antenna tip is the one glowing point, a
   small "awake and happy" signal.
3. **Clean and confident enough as a game icon.** Flat vector-style
   art with soft shading and thick dark outlines: every shape is a
   simple rounded form that survives downscaling. The composition is
   symmetrical and centred, the way an app icon is, and the picture
   was checked at 128 px and 512 px before shipping — eyes, smile,
   cup and steam all stay legible. There is nothing to read, so
   nothing fights the silhouette at small size.

## The lane (winner research)

The resolved cute-picture winners in this family all won with one
clear subject, centred and readable at icon size, and with warmth
and expression over detail — "Starry-eyed wave" (cutest-dog-01) and
"Petal Shelter" (cutest-picture-01, 4,882 entries) are single warm
scenes, not busy compositions. This entry takes that lane and adds
the one fresh beat the brief itself asks for: the cup is not held
in one hand or sitting beside the robot, it is held with TWO hands
at the centre of the frame, so the robot-plus-coffee read is
unmistakable even in a pairwise comparison at a glance. The
two-hands-on-the-mug pose is also the emotional beat — it is a hug,
not a product shot — which is the same "wave + hug one small thing"
shape that won cutest-dog-01, translated to this brief: the small
thing being hugged is the coffee itself.

## What was deliberately left out

- No café, table, window or scenery: a setting would shrink the
  robot and muddle the subject at icon size.
- No second character, pet or mascot: the brief says one tiny robot
  buddy, and a second face would split the judge's attention.
- No text, caption or logo: the judge reads the picture, and words
  would steal space from the face and the cup.
- No photorealism or heavy texture: flat vector shapes stay crisp
  when the picture is shown at 128 px; fur, grain or gradients
  would turn to noise.

## The image

- `entry.png`: 1024×1024, 431,381 bytes (limit 1,048,576).
- Generated with an AI image generator from a single prompt written
  for this competition, then downscaled from 1600×1600 to 1024×1024.
  The full-colour PNG at this size is 431,381 bytes — under the
  gate's 1 MiB limit — so no palette reduction was needed, unlike
  the sibling dog build (which shipped a 256-colour version).
- Viewed before shipping: one cream-and-teal robot, both hands on a
  steaming brown mug, big dark eyes, small smile, amber antenna tip,
  plain warm cream background, no text, no clutter. Checked at 128
  px: robot, cup and steam still legible.

## The program

- `main.ts` copies the shipped `entry.png` to `/output/entry.png`
  after checking the PNG signature, the 1024×1024 size and the
  1 MiB limit. Standard library only, no network, no randomness,
  no clock reads: two runs write the same bytes.
- Replay: runs with `MAKEFUN_OUTPUT_DIR` set to different
  directories both wrote the shipped file's sha256
  (`d8214935f98d7a5876f1e711058dca9d3d89417fffbf5fd4f1bb5437e3a34ee0`).
