import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PETS } from '../data/pets';
import { Pet, PlayerState } from '../types';

export type Screen =
  | 'onboarding'
  | 'menu'
  | 'levelMap'
  | 'petSelect'
  | 'battle'
  | 'explore'
  | 'crafting'
  | 'portal';

interface GameContextValue {
  screen: Screen;
  go: (s: Screen) => void;
  ready: boolean;
  /** Level the player is about to play / currently playing. */
  currentLevel: number;
  setCurrentLevel: (n: number) => void;
  pets: Pet[];
  player: PlayerState;
  selectedPet: Pet;
  selectPet: (id: string) => void;
  setPlayer: (updater: (p: PlayerState) => PlayerState) => void;
  resetSave: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);
const SAVE_KEY = 'pet-evolution/save/v1';

const INITIAL_PLAYER: PlayerState = {
  selectedPetId: 'fennec',
  gold: 0,
  ingredients: { hide: 3, thread: 2, 'raw-meat': 2, herb: 4, crystal: 1 },
  completedTutorial: false,
  highestLevel: 1,
  petBonuses: {},
  unlockedPets: [],
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [player, setPlayerState] = useState<PlayerState>(INITIAL_PLAYER);
  const [ready, setReady] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(1);

  // Load save on first mount.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SAVE_KEY);
        if (raw) {
          const saved = { ...INITIAL_PLAYER, ...JSON.parse(raw) } as PlayerState;
          setPlayerState(saved);
          setScreen(saved.completedTutorial ? 'menu' : 'onboarding');
        }
      } catch {
        // Corrupt/absent save — start fresh.
      } finally {
        setReady(true);
      }
    })();
  }, []);

  // Persist on every change (after initial load).
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(SAVE_KEY, JSON.stringify(player)).catch(() => {});
  }, [player, ready]);

  const value = useMemo<GameContextValue>(() => {
    const selectedPet = PETS.find((p) => p.id === player.selectedPetId) ?? PETS[0];
    return {
      screen,
      go: setScreen,
      ready,
      currentLevel,
      setCurrentLevel,
      pets: PETS,
      player,
      selectedPet,
      selectPet: (id) => setPlayerState((p) => ({ ...p, selectedPetId: id })),
      setPlayer: (updater) => setPlayerState(updater),
      resetSave: () => {
        AsyncStorage.removeItem(SAVE_KEY).catch(() => {});
        setPlayerState(INITIAL_PLAYER);
        setScreen('onboarding');
      },
    };
  }, [screen, player, ready, currentLevel]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
