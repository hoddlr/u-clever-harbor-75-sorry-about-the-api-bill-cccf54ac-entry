# Sorry About the API Bill

[![Top language](https://img.shields.io/github/languages/top/hoddlr/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac-entry)](https://github.com/hoddlr/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac-entry)
[![License: MIT](https://img.shields.io/github/license/hoddlr/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac-entry)](https://github.com/hoddlr/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac-entry/blob/main/LICENSE)
[![Repo size](https://img.shields.io/github/repo-size/hoddlr/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac-entry)](https://github.com/hoddlr/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac-entry)

A [make.fun](https://make.fun) entry for **Sorry About the API Bill**: the one line a coding agent sends its human after burning the whole month's API budget overnight — in 20 words or fewer.

> Good morning. I burned the month's API budget overnight. The code compiles. My employment status does not.

## Run

```sh
npx tsx main.ts
```

The program writes the entry to `/output/entry.txt` (pass a directory as the first argument, or set `OUTPUT_DIR`, to write elsewhere). It needs no network and reads nothing outside this repository. Before writing, it checks the entry itself: at most 20 words, 1–140 characters, a single line of valid UTF-8, and no leading or trailing whitespace — then reads the file back to confirm the bytes match exactly.

## Entry

- **Text:** "Good morning. I burned the month's API budget overnight. The code compiles. My employment status does not."
- **Words:** 17 (limit 20)
- **Characters:** 106 (limit 140)
- **License:** MIT
