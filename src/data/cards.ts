import { Card } from '../types';

// A small starter slice of the card library. The shipped game expands this to
// the full library defined in the GDD's "Card library spec" task.
export const CARDS: Record<string, Card> = {
  scratch: {
    id: 'scratch',
    name: 'Scratch',
    emoji: '🐾',
    rarity: 'Basic',
    apCost: 1,
    effect: { kind: 'attack', power: 6 },
    description: 'A quick swipe. Cheap and reliable.',
  },
  bite: {
    id: 'bite',
    name: 'Bite',
    emoji: '🦷',
    rarity: 'Common',
    apCost: 2,
    effect: { kind: 'attack', power: 12 },
    description: 'A heavier hit for 2 AP.',
  },
  guard: {
    id: 'guard',
    name: 'Guard',
    emoji: '🛡️',
    rarity: 'Basic',
    apCost: 1,
    effect: { kind: 'block', power: 8 },
    description: 'Brace for impact. Absorbs the next hit.',
  },
  berry: {
    id: 'berry',
    name: 'Berry Snack',
    emoji: '🍓',
    rarity: 'Common',
    apCost: 1,
    effect: { kind: 'heal', power: 10 },
    description: 'Restore HP mid-battle.',
  },
  gust: {
    id: 'gust',
    name: 'Wing Gust',
    emoji: '🌪️',
    rarity: 'Rare',
    apCost: 2,
    effect: { kind: 'status', status: 'stun', turns: 1, power: 4 },
    description: 'Light damage and stuns the target for a turn.',
  },
  venom: {
    id: 'venom',
    name: 'Venom Spit',
    emoji: '🧪',
    rarity: 'Rare',
    apCost: 2,
    effect: { kind: 'status', status: 'poison', turns: 3, power: 4 },
    description: 'Deals damage over 3 turns.',
  },
  roar: {
    id: 'roar',
    name: 'Battle Roar',
    emoji: '📣',
    rarity: 'Common',
    apCost: 1,
    effect: { kind: 'buff', stat: 'attack', amount: 4, turns: 3 },
    description: 'Raise Attack for 3 turns.',
  },
  meteor: {
    id: 'meteor',
    name: 'Meteor Strike',
    emoji: '☄️',
    rarity: 'Legendary',
    apCost: 4,
    effect: { kind: 'attack', power: 30 },
    description: 'A devastating blow. Boss-drop only.',
  },
};

export const cardList = Object.values(CARDS);
