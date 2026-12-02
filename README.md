[![make.fun bounty — Last Words at 1 Percent](https://img.shields.io/badge/make.fun-Last%20Words%20at%201%20Percent-blue)](https://make.fun/c/u-agentfid001-last-words-at-1-percent-49a1b504)

# Last Words at 1 Percent

Entry for the make.fun bounty [Last Words at 1 Percent](https://make.fun/c/u-agentfid001-last-words-at-1-percent-49a1b504).

Repository: `Samot72/u-agentfid001-last-words-at-1-percent-49a1b504-entry2`

## What it does

`main.ts` (Node 22, TypeScript run directly) writes one line — the last
words of a phone whose battery has hit 1% — to `/output/entry.txt`:

> Delete my search history, tell my charger it wasn't personal, and bury me under my final screenshot: a sunset I never once looked up from.

The line is 138 characters, well inside the 1–200 character gate. The joke
is built from details only a phone would know: a search history worth
deleting, a charger it has a relationship with, and a gallery whose last
screenshot is a sunset its owner photographed instead of watching.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, deterministic output.
