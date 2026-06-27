import { Recipe } from '../types';

export const RECIPES: Recipe[] = [
  {
    id: 'leather-armor',
    name: 'Leather Armor',
    emoji: '🛡️',
    category: 'armor',
    ingredients: [{ item: 'hide', qty: 2 }, { item: 'thread', qty: 1 }],
    description: 'Reduces incoming damage. Equip before battle.',
  },
  {
    id: 'roast-meat',
    name: 'Roast Meat',
    emoji: '🍖',
    category: 'food',
    ingredients: [{ item: 'raw-meat', qty: 1 }, { item: 'herb', qty: 1 }],
    description: 'Restores a chunk of HP. Usable mid-combat.',
  },
  {
    id: 'energy-tonic',
    name: 'Energy Tonic',
    emoji: '⚡',
    category: 'ap',
    ingredients: [{ item: 'herb', qty: 2 }, { item: 'crystal', qty: 1 }],
    description: 'Restores 2 Action Points instantly.',
  },
];
