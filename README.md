# 🐾 Pet Evolution — iPad App

A 3D-isometric, card-based pet RPG. This repo is the **playable prototype** built
with **Expo + React Native + TypeScript** so it can be (a) tested on a real iPad
today and (b) shipped to the App Store later from the same codebase.

> Status: **v0.1 vertical slice.** Covers the four priority areas — onboarding /
> tutorial, menus & meta, isometric tap-to-move exploration, and touch card
> combat. Art is emoji placeholders standing in for the realistic 3D models.

---

## What's in the slice

| Area | Screen | What works |
|------|--------|-----------|
| Onboarding | `OnboardingScreen` | 5-slide swipeable tutorial teaching cards & AP |
| Menus / meta | `MainMenuScreen`, `PetSelectScreen` | Adventure hub, pet collection, stats, 5-card loadouts |
| Touch combat | `BattleScreen` | Tap-to-play 5-card hand, AP economy, enemy AI, statuses, wave → mini-boss → boss → portal |
| Isometric explore | `ExploreScreen` | Seeded maze, tap/d-pad movement, random encounters, eggs, garden, portal |
| Crafting | `CraftingScreen` | Craft armor / food / AP items from ingredients |
| Rewards | `PortalRewardScreen` | Mission summary + pick-an-upgrade flow |

The game logic is **pure and engine-agnostic** (`src/engine/`, `src/types.ts`) so
it carries straight into the shipped game regardless of the final renderer.

```
src/
  types.ts          # Pet / Card / Enemy / Recipe / PlayerState schemas (from the GDD)
  data/             # sample pets, cards, enemies, recipes
  engine/
    combat.ts       # turn loop, AP, damage formula, status effects (pure)
    maze.ts         # seeded recursive-backtracker maze generator (pure)
  state/            # global game state + lightweight screen navigator
  components/       # reusable UI (buttons, bars, cards)
  screens/          # one file per screen
App.tsx             # root + router
```

---

## Test it on your iPad (no Mac needed)

1. Install **Node.js 18+** on your computer.
2. In this folder: `npm install`
3. `npx expo start`
4. On the iPad, install **Expo Go** from the App Store, open the Camera, and scan
   the QR code shown in the terminal. The app loads live — edits hot-reload.

(You can also press `w` to preview in a web browser, or `i` for the iOS simulator
if you're on a Mac with Xcode.)

---

## Path to the App Store

Publishing needs an **Apple Developer Program** account ($99/yr). Once enrolled:

1. `npm install -g eas-cli && eas login`
2. `eas build:configure`
3. `eas build --platform ios` — builds a signed `.ipa` in the cloud (no Mac required).
4. `eas submit --platform ios` — uploads to App Store Connect for TestFlight / review.

`app.json` already sets the bundle id (`com.petevolution.game`), iPad support, and
landscape orientation.

---

## Roadmap to a full game

- [ ] Replace emoji with the 50 realistic 3D pet models (see "Existing engine" note below)
- [ ] Real isometric 3D rendering (currently a CSS-transform iso grid placeholder)
- [ ] Full card library + balancing pass
- [ ] 100-level tier generator wired to `engine/` difficulty curves
- [ ] Save/load (AsyncStorage now → cloud sync later)
- [ ] Audio, VFX, and polish

### Note on the existing 3D engine
This prototype is intentionally renderer-light so it runs anywhere. If the realistic
3D look comes from a separate engine/template, that integration is tracked as a
follow-up — the combat/maze/data layers here are designed to plug into it without
rewrites. See the chat thread for the integration discussion.
