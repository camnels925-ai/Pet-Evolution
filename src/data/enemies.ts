import { Enemy } from '../types';

export const ENEMIES: Record<string, Enemy> = {
  slime: {
    id: 'slime',
    name: 'Forest Slime',
    emoji: '🟢',
    role: 'regular',
    stats: { hp: 28, attack: 8, defense: 2, speed: 6 },
    moves: ['scratch'],
  },
  boar: {
    id: 'boar',
    name: 'Wild Boar',
    emoji: '🐗',
    role: 'regular',
    stats: { hp: 40, attack: 11, defense: 4, speed: 9 },
    moves: ['bite', 'scratch'],
  },
  wolf: {
    id: 'wolf',
    name: 'Dire Wolf',
    emoji: '🐺',
    role: 'mini-boss',
    stats: { hp: 75, attack: 14, defense: 6, speed: 13 },
    moves: ['bite', 'scratch', 'roar'],
  },
  bear: {
    id: 'bear',
    name: 'Grove Guardian',
    emoji: '🐻',
    role: 'boss',
    stats: { hp: 130, attack: 18, defense: 9, speed: 8 },
    moves: ['bite', 'roar', 'venom'],
  },
};

/** Standard enemy progression for a Forest-tier level (matches the GDD map). */
export const FOREST_LEVEL_WAVE: string[] = ['slime', 'boar', 'wolf', 'bear'];
