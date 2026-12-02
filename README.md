# Sell Sunscreen to a Vampire

Entry for the make.fun bounty
[Sell Sunscreen to a Vampire](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae).

## The line

> Stakes couldn't kill you. Silver couldn't kill you. Four hundred years of slayers couldn't kill you. But one sunny picnic with your girlfriend will — SPF 100, because eternity deserves a day off.

(195 characters — under the 199-character cap.)

## How it works

`main.ts` (Node 22, standard library only) writes the line exactly to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `./output/entry.txt`).

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
