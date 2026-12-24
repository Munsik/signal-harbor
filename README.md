**English** · [한국어](README.ko.md)

# Signal Harbor

![A rescue boat steers between lanes as a wave closes in behind it](docs/share.jpg)

A ferry has broken up on the reef. Steer toward the orange rafts, answer calls from the harbor and get the crew back before the wave catches you.

Signal Harbor is a browser game for learning the Elastic Stack. A single campaign takes you through nine rescue routes, five island missions and a final blackout. On shore, you’ll follow a weather reading from a log file to a dashboard and work out why a station stopped getting policy updates. The game uses sample data. All you need to play is a browser.

## Play

Play in [English](https://munsik.github.io/signal-harbor/?lang=en) or [Korean](https://munsik.github.io/signal-harbor/?lang=ko). No sign-up or Elastic account is required.

### Controls

- Tap a lane or press **1**, **2** or **3** to steer. Use the same keys to pick an answer during a radio call.
- Press **E** to throw the line or confirm an answer, **Space** to boost and **P** to pause. Touch devices show buttons on screen.
- The keys go by position on the keyboard, so they also work on a Korean layout or with an IME on.
- Choose **Training** for more time and a review of the calls you missed.

### Radio calls

- Each route asks three calls from a bank of 119. When you replay a route, the skills you missed come first, then calls you haven't seen.
- **NEW** marks a call you haven't had before. Calls marked ★ are harder and pay 150 extra points.
- Every answer shows the sentence it is based on from the official Elastic documentation, with a link to the page.
- **Call log** lists every call by topic and shows where to find the ones you're missing. Finish a topic to earn its medal.

### Pearls and passengers

- Follow the **pearl trails** to the next raft and around the rocks. Pearls, rescues and right answers fill the fever bar. In a fever, pearls fly to you and count double, and rocks can't stop you.
- Every raft carries one of **20 passengers** with something to say. The passenger book keeps everyone you have met.
- Spend pearls at the **boatyard** on paint, wakes and a mascot for the bow.

### Modes

- **Today's watch** gives everyone the same five calls for the day, with 15 seconds for each. Answering in a row raises your score multiplier up to ×2.
- **Open Sea** opens after stage 1. It is an endless run that gets faster, with a radio call on every leg. A **kraken** attacks every third leg. A battery fires your cannon once, a right answer fires it twice, and three hits win.
- **Islands** have three levels each. You get one star for clearing a level, one for finishing without mistakes or hints and one for beating the par time. Levels 2 and 3 add longer pipelines, eight-field mappings, multi-step ES|QL queries and outage drills.
- Finish all 15 missions to make a captain certificate with your name and results. Solving 60% of the bank makes you a Commodore, and solving every call makes you an Admiral.

To go deeper into a topic, follow the links to [Engineering Notes](https://munsik.github.io/engineering-notes/en/elastic/) in the closing screen and the About window.

Progress, language and sound settings are saved in your browser. They don’t carry over to another browser or address. Radio calls are in English, with captions when you play in Korean. If your device has a Korean voice installed, you can turn on Korean narration in the About window.

## Run locally

From the repository root, run the preview server with Python 3.

```sh
python3 tests/pages.py --serve
```

Open [English](http://127.0.0.1:8781/signal-harbor/?lang=en) or [Korean](http://127.0.0.1:8781/signal-harbor/?lang=ko). Serving the files over HTTP lets the browser load the radio clips. No build step is required.

The live site is served by GitHub Pages from [docs/](docs/) on `main`, so every push to `main` updates the game. The entry point is [docs/index.html](docs/index.html). Assets use relative paths, and `.nojekyll` keeps the files static. Tests, artwork notes and audio tools live outside `docs/`.

## Check a change

Run these checks from the repository root with Node.js 22 or later, Python 3.10 or later and FFmpeg on the path.

```sh
node tests/pairings.cjs
node tests/campaign.cjs
node tests/replays.cjs
node tests/bank.cjs
node tests/endless.cjs
node tests/fun.cjs
npm install --no-save jsdom@26.1.0    # used by the island test
node tests/islands.cjs en
node tests/islands.cjs ko
python3 tests/pages.py
python3 tests/release.py
```

They check the answers in both languages, the documentation quote for every call, all 15 island levels, the order of calls on replays, Today's watch, progression and rewards, asset loading, artwork checksums and audio files. The browser tests `field.cjs` and `rush.cjs` need Playwright and Chrome.

To create a single HTML file for a workshop, run `python3 offline.py signal-harbor-offline.html`. The game and audio are included. External documentation links still need a connection.

## Credits

This is an independent learning project. Elastic does not issue a certification for completing the game. For product behavior, see the [Elastic documentation](https://www.elastic.co/docs/).

The English voices were synthesized with [CMU Flite](https://github.com/festvox/flite). The rendering scripts are in [sound/](sound/). After adding calls to the bank, `python3 sound/mix.py --bank` renders only the new radio clips. The map, island backdrops and drone were generated for this project. See [art/provenance.json](art/provenance.json) for the prompts and file checksums. Product names belong to their respective owners. See [Elastic’s trademark guidelines](https://www.elastic.co/legal/trademarks).

The code is released under the [MIT License](LICENSE).
