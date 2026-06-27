import { Pet } from '../types';

// 6 of the eventual 50 pets — enough to exercise pet-select, loadouts and the
// land/flying split. Stats are placeholder values for balancing later.
export const PETS: Pet[] = [
  {
    id: 'fennec',
    name: 'Fennec',
    type: 'land',
    emoji: '🦊',
    baseStats: { hp: 60, attack: 12, defense: 6, speed: 14 },
    loadout: ['scratch', 'bite', 'guard', 'berry', 'roar'],
    unlocked: true,
  },
  {
    id: 'tortoise',
    name: 'Tortoise',
    type: 'land',
    emoji: '🐢',
    baseStats: { hp: 110, attack: 8, defense: 16, speed: 5 },
    loadout: ['scratch', 'guard', 'guard', 'berry', 'bite'],
    unlocked: true,
  },
  {
    id: 'falcon',
    name: 'Falcon',
    type: 'flying',
    emoji: '🦅',
    baseStats: { hp: 55, attack: 15, defense: 5, speed: 18 },
    loadout: ['scratch', 'gust', 'bite', 'berry', 'guard'],
    unlocked: true,
  },
  {
    id: 'viper',
    name: 'Viper',
    type: 'land',
    emoji: '🐍',
    baseStats: { hp: 65, attack: 13, defense: 7, speed: 13 },
    loadout: ['scratch', 'venom', 'bite', 'guard', 'berry'],
    unlocked: false,
  },
  {
    id: 'owl',
    name: 'Owl',
    type: 'flying',
    emoji: '🦉',
    baseStats: { hp: 70, attack: 11, defense: 8, speed: 12 },
    loadout: ['scratch', 'gust', 'roar', 'berry', 'guard'],
    unlocked: false,
  },
  {
    id: 'dragon',
    name: 'Drake',
    type: 'flying',
    emoji: '🐉',
    baseStats: { hp: 90, attack: 18, defense: 10, speed: 11 },
    loadout: ['bite', 'meteor', 'gust', 'berry', 'guard'],
    unlocked: false,
  },
];
