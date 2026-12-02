# Apakah semua air sama?

[![make.fun badge](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/LRH985621/apakah-semua-air-sama/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/LRH985621/apakah-semua-air-sama/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

One-line answer to "is all water the same, and why?" — in Indonesian.

## The entry

> Tidak. Air zam-zam disucikan, air got dijauhi, air matamu ditampung tisu—semuanya H₂O, yang beda cuma siapa yang berani meminumnya.

131 characters, one line, within the 1–140 gate.

## 中文意思

> 不一样。赞姆赞姆圣水被人供奉，下水道的水被人躲开，你的眼泪只能用纸巾接住——全都是 H₂O，差别只在于，谁敢喝下去。

## 笑点在哪里

三杯水都是 H₂O，待遇却天差地别：圣水被供奉、沟水被嫌弃、眼泪被纸巾接住。
反转在最后一句——水的差别根本不在水本身，而在「谁敢喝」：同一分子，
神圣还是恶心，全看它从哪来、落到谁手里。具体的三杯水（圣水 / 沟水 / 眼泪）
比抽象说「水不一样」更狠，也更贴印尼评委的生活经验。

## How it runs

`main.ts` (Node 22, standard library only) writes the line above to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing
newline. Before writing it checks the entry by Unicode code point count
(1–140 characters), rejects whitespace-only text, and rejects anything
that is not a single line.
