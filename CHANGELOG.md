# Changelog

## 2026-12-14

### Renamed

- The game is now **No Dupes**, and its stamp reads *Dupe!* Saved settings use new browser storage keys (`nodupes-*`), so players see the name screen once.

### Start page and look

- "Three ways to play" on the start page describes each mode.
- The tagline *Dupes are bad, Mmmkay?* sits under the logo, and the site has an icon for browser tabs and phone home screens.
- The header stays on one row on phones, whatever the table code.

### Parameter Sniffing

- A new mode in which one player, the sniffer, didn't get the secret word: 60 topics of 16 words, clues in turn, a 90-second discussion the leader can cut short, and a hidden vote where a tie lets the sniffer escape. A caught sniffer gets one guess at the word.
- Individual points over 5, 8 or 10 rounds: catching the sniffer scores 1 for everyone else, escaping scores the sniffer 2, and naming the word after being caught scores the sniffer 1.
- If the sniffer leaves, the round is dealt again.
- It has its own look: a query editor with the topic as a query, the words as a results grid and the clues as a query log.
- It replaces the earlier Saboteur and Phrases + Saboteur modes.

### Modes

- **Phrases**: 420 phrases of up to five words, clues of up to three words, and any shared word between clues counts as a dupe.
- A mode screen of tiles that open to show how each mode plays, and Change mode in the room setup.
- How to play follows the mode: Classic on the start page, the table's mode at a table, the open tile's mode on the mode screen.
- People only: bots and solo play are gone. Result screens offer Take a seat so a short table can fill up again.

### The table

- **Room leader**: the first person seated runs the table (settings, start, next round, skip, pass the turn, stop waiting, removing players). The lead passes on after about two minutes away and comes back on return. Clue-givers keep Swap and Show.
- How to play is open by default, can be collapsed, and remembers each player's choice.
- After a wrong guess, Next round waits 15 seconds so the others can vote it close enough.
- The guess on the result screen is bigger.

### Clues

- Other forms of a word are struck automatically (*run*, *running*, *ran*); guesses accept plurals.
- Clues written in CamelCase or with hyphens or dashes are refused.
- Matching fixes: *huge* no longer matches *hug*, more little words are ignored in Phrases, and a clue of only little words is checked against the whole phrase.

### Fixes

- The Clues step could get stuck waiting for clues that would never come.
- Reloading the page could hand the lead to someone who had left.
- Strike and Keep marks could be lost; each clue now carries its own.
- Every action checks the game is still where the button was drawn.
- Table data from other players is cleaned before use.
- Leave, remove and back-to-the-lobby ask for a second click during a game.
- Undo says who did it. Music is off by default. Practice rounds don't wait for votes.
- An expired countdown no longer redraws the page in a loop.

### Layout and accessibility

- Phones: a one-row header, a compact round tracker, and the clue box kept in view.
- Long clue words shrink to fit instead of breaking across lines; stamps clear the struck word.
- Contrast fixes for green tags, error text and the "(left)" note.
- Screen readers hear each new step and every message; focus stays put when other players act; Strike and Keep say which clue they act on.
- All mode tiles are one height.

## 2026-12-11

- HTTPS served by the game server itself, from a `.pfx` certificate (`PFX_PATH`, `PFX_PASSPHRASE`).
- Two new music tracks, 8-Bit Adventure and Steel Mill, matched in loudness to the other three.
- A game pauses when fewer than three players are seated, and picks up where it left off; a departed player's turn can be passed on.
