import React, { createContext, useContext, useMemo, useState } from 'react';
import { PETS } from '../data/pets';
import { Pet, PlayerState } from '../types';

export type Screen =
  | 'onboarding'
  | 'menu'
  | 'petSelect'
  | 'battle'
  | 'explore'
  | 'crafting'
  | 'portal';

interface GameContextValue {
  screen: Screen;
  go: (s: Screen) => void;
  pets: Pet[];
  player: PlayerState;
  selectedPet: Pet;
  selectPet: (id: string) => void;
  setPlayer: (updater: (p: PlayerState) => PlayerState) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

const INITIAL_PLAYER: PlayerState = {
  selectedPetId: 'fennec',
  gold: 0,
  ingredients: { hide: 3, thread: 2, 'raw-meat': 2, herb: 4, crystal: 1 },
  completedTutorial: false,
  highestLevel: 1,
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [player, setPlayerState] = useState<PlayerState>(INITIAL_PLAYER);

  const value = useMemo<GameContextValue>(() => {
    const selectedPet = PETS.find((p) => p.id === player.selectedPetId) ?? PETS[0];
    return {
      screen,
      go: setScreen,
      pets: PETS,
      player,
      selectedPet,
      selectPet: (id) => setPlayerState((p) => ({ ...p, selectedPetId: id })),
      setPlayer: (updater) => setPlayerState(updater),
    };
  }, [screen, player]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
