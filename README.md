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
| Menus / meta | `MainMenuScreen`, `PetSelectScreen` | Adventure hub, 50-pet collection, stats, 5-card loadouts |
| **Real 3D** | `Pet3D` / `PetStage` | Live Three.js isometric pet model (procedural placeholder), with 2D fallback |
| World map | `LevelMapScreen` | 100 levels across 6 biome tiers, unlock gating |
| Touch combat | `BattleScreen` | Tap-to-play 5-card hand, AP economy, enemy AI, statuses, seeded per-level waves → mini-boss → boss → portal |
| Isometric explore | `ExploreScreen` | Seeded maze, tap/d-pad movement, random encounters, eggs, garden, portal |
| Crafting | `CraftingScreen` | Craft armor / food / AP items from ingredients |
| Rewards | `PortalRewardScreen` | Level-aware mission summary + persistent pick-an-upgrade flow |

The game logic is **pure and engine-agnostic** (`src/engine/`, `src/types.ts`) so
it carries straight into the shipped game. Content lives in `src/data/`
(50 pets, 23 cards, recipes) and `src/engine/levels.ts` (6 tiers, 100 levels).

### 3D rendering
`src/components/PetStage.tsx` renders a live Three.js scene via `expo-gl`
(bundled in Expo Go — no custom build needed). It's a procedural low-poly pet on
an isometric camera; dropping in the real GLTF models later only touches that file.
`Pet3D` wraps it in an error boundary + lazy chunk, so any GL failure on a device
falls back to the 2D emoji instead of breaking the screen.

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

> **Built for Expo SDK 54** — matches the App Store version of Expo Go (which
> only runs one SDK at a time). If your Expo Go shows a different "Supported SDK"
> number, the project must be bumped to match or it loads a blank screen.

## Option A — iPad only, no computer (Expo Snack)

1. Install **Expo Go** (SDK 54) from the App Store on the iPad.
2. In Safari go to **snack.expo.dev** → tap **aA** → **Request Desktop Website**.
3. Project panel **⋯** → **Import git repository**, paste:
   `https://github.com/camnels925-ai/pet-evolution/tree/claude/pet-evolution-gdd-y3iiwo`
4. Set the SDK selector to **54**, then preview on **My Device** (opens in Expo Go)
   or the **Web** tab (2D only — the 3D pet falls back to an emoji on web).

## Option B — with a computer

1. Install **Node.js 18+**.
2. `npm install`
3. `npx expo start`
4. Install **Expo Go** on the iPad, scan the QR code. Live hot-reload.

(Press `w` for a web preview, or `i` for the iOS simulator on a Mac with Xcode.)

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

- [x] Save/load with AsyncStorage (progress + upgrades persist between sessions)
- [x] Persistent pet upgrades from portal rewards
- [x] Real isometric 3D rendering (Three.js via `expo-gl`, free/MIT)
- [x] 50-pet roster + expanded card library
- [x] 100-level world map across 6 biome tiers with difficulty scaling
- [ ] Replace the procedural placeholder with 50 realistic GLTF pet models
- [ ] Balancing pass on cards/enemies; status-effect buff stacking polish
- [ ] Move the whole game world to 3D (currently 3D is the pet viewer; battle/explore are 2D)
- [ ] Audio, VFX, and polish
- [ ] App Store: icon, splash, EAS build + submit (needs Apple Developer account)

### Rendering plan
This prototype is intentionally renderer-light so it runs in Expo Go today. When we
add realistic 3D, the plan is a **free, MIT-licensed web 3D engine** (Three.js via
`react-three-fiber`/`expo-gl`, or Babylon.js) — no paid engine license needed. The
combat/maze/data layers in `src/engine` and `src/types.ts` are renderer-agnostic, so
that swap touches only the view layer.
