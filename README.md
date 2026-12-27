# Preko plota

*Over the Fence.* A 3D neighbourhood kids' baseball game that runs in the browser, in English and Serbian. All kids, teams, fields, cards and tunes are original.

## Play it on your computer

You need [Node.js](https://nodejs.org).

```
npm start
```

Then open http://localhost:8080. The game loads three.js and its fonts from the internet, so you need to be online.

## What's in it

- 24 kids, 8 teams, 5 fields
- Match, 14-game league with playoffs, cup, two players on one computer, T-ball, derby, practice, watch
- Trick-pitch and batting cards, base stealing, strategy board, album and trophies

## Files

| File | What it holds |
|---|---|
| `src/sim.js` | Kids, teams, fields and pitches (at the top), then the rules and ball physics |
| `src/view.js` | 3D drawing: kids, fields, camera |
| `src/main.js` | Text, menus, controls, sound, game loop |
| `src/text2.js` | More text, commentary lines, trophies |
| `src/league.js` | League, strategy board, album |
| `src/head.html` | Page layout and styles |
| `index.html` | The finished game. Built from `src/`, so don't edit it by hand |

## Making a change

1. Edit a file in `src/`.
2. Run `npm run build`.
3. Run `npm test`. It plays 560 computer-only games and stops if the rules break.
4. Commit both `src/` and `index.html`.

## Saved games

Matches, seasons and trophies are saved in the player's own browser (localStorage, keys starting with `plot-`).
