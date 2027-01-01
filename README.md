# NIGHT SHIFT: TIDELINE

Five deliveries. A rising tide. Every turn counts.

An original, single-player port-city dispatch game for the Ultimate AI Game Hackathon 2027. A storm has cut critical routes between municipal facilities. Get fragile and vital cargo to the right destination before each shift runs out. The five missions introduce blocked roads, damaged road costs and a tide that closes another road during play.

## Play

- Arrow keys, WASD, or the on-screen arrows drive along connected streets.
- Collect the cargo at the glowing pickup, then deliver it at the next glowing destination.
- Normal streets cost one time unit. Damaged streets cost three. Barricaded roads cannot be traversed.
- Sound is optional and plays fictional spoken dispatch updates. The same information is visible as readable text.
- Route Assist shows a safe weighted route through the current network. On small portrait screens, use Map Overview to switch from follow-camera to the whole district.
- Clear all five missions, compare scores, or replay a mission to improve efficiency.

## Run locally

Serve the directory as static files; no API, credentials, install or build step is required.

```sh
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. All gameplay stays in the browser. The demo link is supplied in the contest submission.

## Structure

- `core.mjs`: deterministic mission reducer, connected road graph, costs, cargo and deadline state, weighted route planning.
- `game.mjs`: keyboard/touch input, isometric Canvas renderer, animated movement, responsive camera, state-bound interface and local sound.
- `assets/`: original sprite artwork and fictional stock-voice radio clips. No external runtime dependencies.

## Quality checks

```sh
node --test core.test.mjs graph.test.mjs ui-smoke.test.mjs
```

24 offline tests passed, including an independently enumerated time-expanded search for all five missions. Actual Opera browser QA completed all missions using keyboard and modal buttons, with zero JavaScript exceptions. 390px portrait layout tested without horizontal overflow. All mission times and scores are fictional game measures, not real-world dispatch recommendations.

## Required event technology disclosure

OpenAI coding assistant helped design, code and test the original game; OpenAI image generation created the sprite artwork; Supertonic 3 stock voices synthesized fictional radio dialogue. All runtime rules are deterministic JavaScript. No other game assets, code or prior project were reused.

## Tools and asset provenance

HTML/CSS, Canvas 2D and native JavaScript modules; Node.js tests, Opera browser QA, FFmpeg and ReportLab for submission deliverables. Original game design, generated sprite artwork and radio scripts were created for this event. Supertonic 3 model used under [OpenRAIL-M](https://huggingface.co/Supertone/supertonic-3); model weights are not redistributed. The game contains no franchise characters, maps, music, brand assets or third-party game code.
