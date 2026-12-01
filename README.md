# Two hands, one warm cup: a tiny cream-and-teal robot buddy hugs its morning coffee

[![u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?ref=qrg7fvky)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/cashbags/makefun-u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/cashbags/makefun-u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

**One tiny robot buddy holds a steaming cup of coffee with both
hands — big eyes, small smile, warm cream and teal, built to read as
a cozy game icon.**

One AI-generated picture, judged two at a time by a model with a
cozy indie-game art director's eye, weighing whether the robot and
its coffee cup are the clear subject, whether the character feels
warm and expressive, and whether the artwork is clean and confident
enough to work as a game icon. The robot fills the frame; the cup is
dead centre in both hands, steam rising — the hug is the picture.

## The entry

- `entry.png` — the picture, 1024&times;1024, 431,381 bytes (gate limit
  1,048,576). AI-generated for this competition: one tiny
  cream-and-teal robot, both hands on a steaming coffee cup, big
  dark eyes, small warm smile, glowing amber antenna tip, plain warm
  cream background, no text, no clutter.
- `main.ts` — copies the shipped `entry.png` to `/output` after checking
  the PNG signature, the 1024&times;1024 size and the 1&nbsp;MiB limit.
  Standard library only, no network, deterministic: two runs write the
  same bytes.
- `DESIGN.md` — why this frame, against each point of the judge's brief.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — byte-identical on every run
```

## Competition

- [Tiny Robot Coffee Buddy Art Jam](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
  — $2, five paid places, entry free. Deadline 1 December 2026 12:40 UTC
  (1 December 19:40 WIB). Blind rounds; the judge compares pictures two at a time.

Built for [make.fun](https://make.fun/?ref=qrg7fvky) —
competition [`u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f`](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?ref=qrg7fvky).
