# Signal Harbor

[한국어로 읽기](README.ko.md)

A ferry has broken up on the reef. Steer toward the orange rafts, answer calls from the harbor and get the crew back before the wave catches you.

Signal Harbor is a browser game for learning the Elastic Stack. A single campaign takes you through nine rescue routes, five island missions and a final blackout. On shore, you’ll follow a weather reading from a log file to a dashboard and work out why a station stopped getting policy updates. The game uses sample data. All you need to play is a browser.

## Play locally

From the repository root, run the preview server with Python 3.

```sh
python3 tests/pages.py --serve
```

Open [English](http://127.0.0.1:8781/signal-harbor/?lang=en) or [Korean](http://127.0.0.1:8781/signal-harbor/?lang=ko). Serving the files over HTTP lets the browser load the radio clips. No build or Elastic credentials are required.

- Tap a lane or press **1**, **2** or **3** to steer. The same controls select an answer during a radio call.
- Press **E** to throw the line or confirm an answer. **Space** boosts the boat and **P** pauses the game. Touch controls are on screen.
- Choose **Training** for more time and a chance to review missed calls.
- Each route draws its three radio calls from a bank of 119. The first trip asks one version of each of the route's three skills. On replays, a skill you missed comes back first as a different call, then calls you haven't seen, then the ones asked longest ago. Wrong options rotate too. A call you haven't seen before shows NEW, and calls marked ★ are harder and pay 150 extra points.
- **Call log** lists every call by topic: what you've found, what you've solved and where to look for the rest. Finishing a topic earns its medal. **Today's watch** gives everyone the same five calls for the day on a 15-second clock. Back-to-back correct answers raise a points multiplier up to ×2, a perfect five earns a bonus, and it keeps your best score, a streak for consecutive days and a result you can copy.
- Every answer, in the radio review, the call log and the island quizzes, shows the sentence from the official Elastic documentation that states it, with a link to the page.
- Clearing stage 1 opens **Open Sea**, an endless run with no harbor. Every leg brings a radio call from the whole bank, the water gets faster, and right or wrong answers move the wave a lot. It keeps your best score and longest run, and you can copy the result.
- Each of the five islands has three levels. The goal card shows what to build and how, a clock runs against a par time, and you earn up to three stars: clear the level, finish without mistakes or hints, and beat the par time. Clearing a level opens the next one. Level 2 and 3 add harder jobs: path patterns for the log input, longer pipelines with decoy processors, eight-field mappings, multi-step ES|QL queries and outage drills with a Logstash bridge. The route shows the stars you have for each island.
- Keys work by physical position, so E, P, W, S and the number keys respond on a Korean layout or with any IME on.
- After all 15 missions you can make a captain certificate with your name, accuracy, calls solved and progress per topic. Solving 60% of the bank raises the rank to Commodore, and solving every call makes it Admiral. The closing screen and the About window link to [Engineering Notes](https://munsik.github.io/engineering-notes/en/elastic/) for players who want to go deeper.

The browser stores progress, language and sound settings locally. Saves stay with the browser profile and origin. A new host starts with a separate save. Korean narration is optional on devices with a local Korean voice. Otherwise you’ll hear English radio calls with Korean captions.

## Publish on GitHub Pages

The entire game lives in [docs/](docs/). The entry point is [docs/index.html](docs/index.html). Assets use relative paths, and `.nojekyll` keeps the files static. The tests, artwork notes and audio tools live outside the published directory.

**Keep Pages disabled during private development.** A private repository can serve a public Pages site. Changing repository visibility and enabling Pages are separate steps.

1. Review the source and commit history before making the repository public.
2. After the repository is public, open [Settings → Pages](https://github.com/Munsik/signal-harbor/settings/pages). Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/docs**, then **Save**.
3. Wait for the Pages deployment to finish. Open the published site in a signed-out browser, try both languages, start a rescue and check the radio.

Alternatively, after making the repository public, an administrator with an authenticated GitHub CLI can run `sh scripts/enable-pages.sh --enable` for step 2. Use `--check` to inspect the current settings. The script never changes visibility or replaces an existing Pages configuration.

Future pushes to `main` update the published game. If you link to it from Engineering Notes, use the URLs below once the first deployment succeeds.

| Language | Expected Pages URL |
| --- | --- |
| English | `https://munsik.github.io/signal-harbor/?lang=en` |
| Korean | `https://munsik.github.io/signal-harbor/?lang=ko` |

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [GitHub Pages API](https://docs.github.com/en/rest/pages/pages#create-a-github-pages-site)

## Check a change

Run these checks from the repository root with Node.js 22 or later, Python 3.10 or later and FFmpeg on the path.

```sh
node tests/pairings.cjs
node tests/campaign.cjs
node tests/replays.cjs
node tests/bank.cjs
node tests/endless.cjs
node tests/islands.cjs      # needs jsdom: npm install --no-save jsdom
python3 tests/pages.py
python3 tests/release.py
```

These checks cover answer keys in both languages, the official-doc quote for every call, every island level played through the page, how replays pick calls, Today's watch, progression, replay rewards, asset loading at the project path, artwork checksums and audio decoding. The two optional browser scripts in `tests/` require Playwright and Chrome.

To create a single HTML file for a workshop, run `python3 offline.py signal-harbor-offline.html`. The game and audio are included. External documentation links still need a connection.

## Credits

This is an independent learning project. Elastic does not issue a certification for completing the game. For product behavior, see the [Elastic documentation](https://www.elastic.co/docs/).

The English voices were synthesized with [CMU Flite](https://github.com/festvox/flite). The rendering scripts are in [sound/](sound/). After adding calls to the bank, `python3 sound/mix.py --bank` renders only the new radio clips. The map, island backdrops and drone were generated for this project. See [art/provenance.json](art/provenance.json) for the prompts and file checksums. Product names belong to their respective owners. See [Elastic’s trademark guidelines](https://www.elastic.co/legal/trademarks).

The code is released under the [MIT License](LICENSE).
