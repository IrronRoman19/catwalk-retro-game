# CATWALK // Arcade

CATWALK is a small retro-style browser arcade game starring an upright black-and-white cat. The cat can wander freely across an open grid map, with simple standing and walking animations that respond to movement.

## Quick Start (Clean Checkout)

Everything needed to run the game is committed to the repository. No build step, package install, or gitignored files (such as `.agents/skills/`) are required.

**Option 1 — open directly:** open `index.html` in any modern web browser.

**Option 2 — local server:** from the repository root run:

```sh
python -m http.server 8000
```

then visit `http://localhost:8000/`.

**Live demo:** the game is deployed on GitHub Pages at <https://irronroman19.github.io/catwalk-retro-game/>.

## Play

Open `index.html` in a modern web browser. No build step, server, or dependency installation is required.

Use the arrow keys to move:

- **Up**: move north
- **Down**: move south
- **Left**: move west
- **Right**: move east

On touch devices or with a mouse, press and hold the directional buttons below the game to move in the same four directions.
Use the **FIRE** button below the game to attack the rat on touch devices or with a mouse.

The cat can explore the entire blank map and is kept inside its visible boundaries.

Collect the occasional items to increase the score:

- **Regular coin**: +10 points
- **Coin x2**: +20 points
- **Coin x5**: +50 points
- **Coin x10**: +100 points
- **Fish**: +100 points and restores 30 HP
- **Water**: +50 points and restores 10 HP
- **Yogurt**: +70 points and restores 20 HP

The game also includes synthesized retro sound effects: footsteps play while the cat walks, and each collectible has its own pickup chime. Sound starts after the first arrow-key press because browsers block audio before user interaction.

Coins spawn in randomized batches of 1 to 5 items at a random interval of 5 to 10 seconds. Coin values are randomly selected: regular coins have a 13/24 chance, x2 coins 1/4, x5 coins 1/8, and x10 coins 1/12. Fish, water, and yogurt spawn in randomized batches of 1 to 4 items at a random interval of 10 to 30 seconds, with each item randomly choosing its kind. One fish, one water, and one yogurt item spawn immediately at game start, and coins include an immediate starting coin. After a restart, one randomly selected fish, water, or yogurt item and a coin spawn immediately. Spawned items stay on the map until the cat collects them. Collecting food restores health and the HUD displays how many food items the cat has received.

Use the **Mute Audio** button in the game HUD or pause menu to mute and unmute sound effects.

The cat has a health bar below it on the map. Green indicates at least 70 HP, yellow indicates more than 30 and less than 70 HP, and red indicates 30 HP or less. The HUD health bar uses the same colors. When the cat takes damage, it briefly blinks and a damage message appears. Collecting food or coins and defeating the rat show temporary status messages. At 30 HP or below, a low-health warning remains visible until health improves.

Press **Esc** or the **Pause** button to open the pause menu. The pause menu freezes movement, animation, item timers, and score activity; choose **Resume Game** or press **Esc** again to continue.

The cat starts with 100 HP. A poisoned mushroom appears at a randomized 30 to 60 second interval and disappears 15 seconds after spawning. Each mushroom has a pie-style timer around it that starts full and empties as its lifetime runs out. Touching one removes 25 HP and the mushroom disappears. When health reaches 0, the game ends and shows the final score and food count. Select **Play Again** to reset the entire session.

Poisoned mushrooms spawn at least 3 map blocks (120 pixels) from the cat. Contact plays a damage sound, and reaching 0 HP plays a distinct game-over sound. These sounds follow the mute control.

One rat spawns after a random 30-45 second interval at least 200 pixels from the cat. The rat wanders to random locations across the map and displays its 100 HP health bar beside its body in the canvas, rather than in the interface. If the rat touches the cat, it deals damage; press **Space** or **ATTACK** to damage a nearby rat only when the cat is facing it. The cat has separate up, down, left, and right poses and walking animations. A rat disappears when its health reaches 0.

## Files

- `index.html` - game layout and interface
- `styles.css` - retro arcade styling and responsive layout
- `game.js` - canvas rendering, movement, animation, and keyboard controls

## Style

The game uses a CRT-inspired dark-green board, grid-based open terrain, pixelated rendering, and a bold color-coded arcade HUD. The map no longer renders decorative terrain labels. The cat is drawn directly on the HTML canvas, so the game does not need external image assets.

## Quality & Governance Checks

All checks below are reproducible from a clean checkout using only tools already on a developer machine (Node.js and Git). None depend on gitignored files.

**Syntax & whitespace:**

```sh
node --check game.js
git diff --check
```

**Offline independence:** the game must stay 100% offline. Verify there are no external runtime or asset dependencies:

```sh
# ripgrep (any OS):
rg -n "https?://|fetch\(|XMLHttpRequest" index.html game.js styles.css

# or classic grep (macOS/Linux):
grep -rnE "https?://|fetch\(|XMLHttpRequest" index.html game.js styles.css
```

Expected result: no matches.

**DOM ID parity:** every element ID referenced by `game.js` must exist in `index.html` (and vice versa for interactive elements). Extract `id="..."` attributes from `index.html` and `querySelector('#...')` / `getElementById('...')` calls from `game.js` and compare the two sets — they must match exactly.

**Canvas overlay bounds:** entity-attached canvas indicators (e.g., `drawCatHealthBar()` in `game.js`) must stay inside `[0, canvas.width]` x `[0, canvas.height]` at the entity's movement-clamp extremes. Cross-check clamp constants (e.g., `cat.y` clamped to `canvas.height - 44`) against indicator offsets so bars never clip past the canvas edge.

### How the governance pieces fit together

- **`AGENTS.md`** — the source of truth for project rules: the modular game loop, retro visual palette, measurable acceptance criteria, zero-dependency constraint, and the Canvas Overlay Bounds & Playfield Label Sync rule. It also defines the `ready-for-agent` pipeline for autonomous issue work.
- **`.pr_agent.toml`** — configures the PR reviewer agent with project context: it is instructed to reject suggestions for external packages, CDNs, or network calls, and to specifically check pause-state freezing, input cleanup, canvas bounds, and `localStorage` safety.
- **Qodo PR review** — automated review runs on every pull request; valid High/Medium findings must be fixed and the review re-run until clean, per the quality gate in `AGENTS.md`.
- **Checkly synthetic monitoring** — external uptime checks periodically load the live GitHub Pages URL to confirm the deployed game stays reachable and renders; it complements the local checks above, which verify correctness before merge.