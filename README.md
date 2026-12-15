# No Dupes

*Dupes are bad, Mmmkay?*

A word game for remote teams on a video call. Everyone writes a clue to help one teammate guess a secret word, and any clue that someone else also wrote gets stamped out. One person starts a table and pastes the invite in the meeting chat, and everyone plays in the browser.

## Modes

| Mode | Players | How it plays |
|---|---|---|
| **Classic** | Co-op, 3 to 10 | One player guesses a secret word from everyone else's one-word clues. Matching clues cancel out, and so do other forms of the same word (*run*, *running*, *ran*). 1,755 words across Easy, Medium and Hard. |
| **Phrases** | Co-op, 3 to 10 | The secret is a phrase of up to five words, and clues can be up to three words. Two clues that share at least two meaningful words both cancel out, and no word from the phrase is allowed. Clues and guesses can use capitals and punctuation. 420 phrases. |
| **Arcade Afterparty** | Points, 4 to 10 | A neon hidden-role game with 12 game, anime, and pop culture categories. Give clues, find the infiltrator, and score over 5, 8 or 10 rounds. |
| **Parameter Sniffing** | Points, 4 to 10 | Everyone sees a topic and its 16 words, and everyone but the sniffer knows which word is the secret. Clues go round in turn, then the table talks for 90 seconds and votes. A caught sniffer can still score by naming the word. 60 topics; 5, 8 or 10 rounds. |

Also at every table:

- **Bots fill empty seats.** With fewer than seven people, bots join automatically so the table has seven players. They make room for people who join, play all four modes, and use the included clue decks without an AI service. A person remains the room leader.
- **A room leader.** The first person seated chooses the mode, level and length, starts the game, moves it on between rounds and can remove players. If the leader drops off for a couple of minutes, the next person takes over until they're back.
- **A coached practice round** that walks everyone through each step and doesn't count.
- **Close enough.** A plural of the word counts as right, and the rest of the table can vote a near miss in.
- **Any screen.** It works on a phone, follows the light or dark setting, and announces each new step to screen readers.
- **Music**: five original tracks made in the browser, off until a player turns them on.

## What's here

```
server.js            the game server: static files, a small JSON store and live updates (Node.js 18+, no required packages)
public/index.html    the whole game, one page with no build step
public/words.js      Classic word decks (easy, medium, hard)
public/phrases.js    Phrases decks
public/topics.js     Parameter Sniffing topics
public/arcade-topics.js  Arcade Afterparty categories and bot clues
tests/               end-to-end tests that play the game in headless Microsoft Edge, and deck checks
data/                saved tables (created on first run, not committed)
```

## Run it on your machine

1. Install Node.js 18 or newer (for example `winget install OpenJS.NodeJS.LTS` on Windows).
2. In this folder, run `npm start`.
3. Open <http://localhost:3000>.

To try several players on one computer, open `http://localhost:3000/?as=Ana`, `?as=Ben` and `?as=Cal` in separate tabs. Each `?as=` name is its own player.

## Host it on a server

1. Install Node.js 18 or newer on the server.
2. Copy `server.js`, `package.json` and the `public` folder to it.
3. Keep `node server.js` running with your usual service manager. For example:

   **Linux (systemd)**, as `/etc/systemd/system/no-dupes.service`:

   ```
   [Unit]
   Description=No Dupes game
   After=network.target

   [Service]
   WorkingDirectory=/opt/no-dupes
   ExecStart=/usr/bin/node server.js
   Environment=PORT=3000
   Restart=always
   User=nodupes

   [Install]
   WantedBy=multi-user.target
   ```

   Then `sudo systemctl enable --now no-dupes`.

   **Windows Server**: run it as a service with a wrapper such as NSSM (`nssm install NoDupes "C:\Program Files\nodejs\node.exe" server.js`, with the app folder as the startup directory), under a service account that can write to `data`.

   **Azure App Service (Node)** or a similar platform: deploy the folder with the start command `node server.js`. The platform's `PORT` is picked up automatically. Point `DATA_DIR` at persistent storage, and run a single instance.

### Serving HTTPS itself

Set `PFX_PATH` to a `.pfx` certificate and `PFX_PASSPHRASE` to its passphrase, and the server serves HTTPS on `PORT` with no proxy in front. Leave `TRUST_PROXY` unset. Keep the certificate and passphrase out of this repository.

### Behind a reverse proxy

Put it behind your usual proxy (nginx, IIS with ARR, Caddy, Azure Front Door) and terminate HTTPS there.

- Live updates use Server-Sent Events on `/api/events`, which is a long-lived response. Turn off response buffering for it (nginx: `proxy_buffering off;`; the server already sends `X-Accel-Buffering: no`) and allow long read timeouts.
- The game can live at the site root or under a sub-path such as `https://games.example.com/no-dupes/`. Under a sub-path, make sure the URL ends in a slash.
- Set `TRUST_PROXY` to the number of proxies in front of the server (usually `1`) so rate limits apply per player rather than per proxy. The server reads the player's address that many entries from the end of `X-Forwarded-For`, the part your own proxies wrote.

## Settings

All optional, set as environment variables:

| Variable | Default | What it does |
|---|---|---|
| `PORT` | `3000` | Port to listen on |
| `HOST` | `0.0.0.0` | Address to listen on (`127.0.0.1` keeps it local) |
| `PFX_PATH` | none | A `.pfx` certificate; when set, the server serves HTTPS with it |
| `PFX_PASSPHRASE` | none | The certificate's passphrase |
| `DATA_DIR` | `./data` | Where tables are saved between restarts |
| `TABLE_TTL_DAYS` | `7` | Tables nobody has touched for this long are deleted |
| `MAX_TABLES` | `5000` | Most tables kept at once |
| `TRUST_PROXY` | off | Number of proxies in front of the server |

## Tests

The tests play the real game: each suite starts its own server on a private local port with its own data folder, and drives one or more players in headless Microsoft Edge. They expect Edge at its default install path; change `EDGE` in `tests/harness.mjs` if yours is elsewhere. Give each run a scratch folder outside `public` (`.scratch` is ignored by git).

```
node tests/test-modes.mjs . .scratch          # mode screen and Phrases; sniff section needs updating for bots
node tests/test-leader.mjs . .scratch         # legacy people-only leader checks (need updating for bots)
node tests/test-people.mjs . .scratch         # legacy people-only join/leave checks (need updating for bots)
node tests/test-forms.mjs . .scratch          # word forms and the clue rules
node tests/test-bots.mjs . .scratch           # bot seats and turns in all three modes
node tests/test-rules.mjs . .scratch          # How to play
node tests/test-layout.mjs . .scratch         # layout, phones, contrast, focus and screen-reader announcements
node tests/check-topics.mjs                   # topics.js against the page's own matcher
node tests/check-phrases-page.mjs public/index.html public/phrases.js
node tests/test-server.mjs . <some.pfx> <passphrase> .scratch/server   # HTTP and HTTPS serving
node tests/smoke-live.mjs <msedge.exe> .scratch/edge <url>             # a deployed copy loads cleanly
```

`test-modes.mjs` also takes a part name (`screen`, `sniff` or `phrases`) to run one section.

## Things to know

- **No sign-in.** Players type a name and the browser remembers it. Anyone who can reach the server can create or join a table, so host it where only your team can reach it (an internal network, a VPN, or behind a single sign-on proxy).
- **Storage** is one JSON file in `DATA_DIR`, written a moment after each change. Run a single instance, because live updates are held in memory.
- **Decks.** Each line of `words.js` is `word:clue,clue,clue`. The game plays the word; the three clues beside it only show that the word can be clued in one word. `tests/check-topics.mjs` and `tests/check-phrases-page.mjs` check the other two decks with the page's own matching rules; run them after any edit.
- **Fonts** load from Google Fonts. Without internet access the game falls back to system fonts and still works.
