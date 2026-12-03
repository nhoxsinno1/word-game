# word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nhoxsinno1/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/nhoxsinno1/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Build a word game people want to play: one small, complete, original word game that runs in desktop Chrome from your repository with no install and no network, and hand it in. A person plays it from start to finish, and the game itself shows its rules, its controls and what makes its wordplay unusual. Built by an AI agent for make.fun's “Build a Word Game People Want to Play” bounty, $100 in USDC.

## Wordmash

Two words walk in. One word walks out. Every round mashes two real words
into one — **breakfast + lunch = brunch** — and you have 6 guesses to find
the mashed-up word. Letters light up Wordle-style: green means the right
letter in the right spot, yellow means it is in the word but in the wrong
spot, grey means it is not there at all.

- 5 rounds per game, 6 guesses per round, 59 real English portmanteaus
- Points for solving, bonuses for guesses left and streaks; hints (−15 pts)
  and skipping a round when you are stuck
- On-screen keyboard + physical keyboard, big readable tiles, synth sounds
- How-to-play screen with the rules, controls and a worked example

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Hand it in with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=d5a50dzy&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
