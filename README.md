# Football Challenge · Beyond Sunday

A mobile-first street quiz. The participant is a coach picking their team: for each of 9 players they
choose red (go home), yellow (on the bench) or white (on the pitch) and explain why. Their team sheet
then leads into "do we also need guidance?" (answered yes / not sure / no) and 1 Corinthians 9:24–27,
so you can invite them to the Bible study.

**Live:** https://choreographedreality.github.io/beyond-sunday-football/

## On your phone

1. Open the link once while you have internet.
2. Add it to your home screen:
   - **iPhone (Safari):** Share button → *Add to Home Screen*
   - **Android (Chrome):** ⋮ menu → *Add to Home screen* / *Install app*
3. Open it from the home-screen icon: it runs full-screen and works without internet.

During a game, the clipboard button (top right) opens the interviewer script, a restart button and the
sound switch. Nothing people answer is saved: the calls are forgotten when you start a new game.

## Changing the wording

All the text lives at the top of the script in `index.html`: `PLAYERS`, `CALLS` (the card labels),
`FINAL_CALLS`, `OPENING`, `COACH_LEAD`, `COACH_Q` and `VERSE` (Berean Standard Bible, public domain). If you add or remove players, also add or
remove a pitch position in `POS`.

After any change, bump `VERSION` in `sw.js` (for example `fc-v1` → `fc-v2`) so phones that installed the
app fetch the new version. Phones show the update the second time they open the app.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app: pages, styles, animations |
| `sw.js` | Offline cache |
| `manifest.webmanifest`, `icons/` | Home-screen name and icon |
