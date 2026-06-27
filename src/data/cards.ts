import { Card } from '../types';

// Card library. Ids are stable (save files reference them). Organised by rarity.
// The shipped game expands the balancing numbers; the set below is broad enough
// to give every pet archetype a distinct loadout.
export const CARDS: Record<string, Card> = {
  // ── Basic ──────────────────────────────────────────────────────────────────
  scratch: { id: 'scratch', name: 'Scratch', emoji: '🐾', rarity: 'Basic', apCost: 1, effect: { kind: 'attack', power: 6 }, description: 'A quick swipe. Cheap and reliable.' },
  guard: { id: 'guard', name: 'Guard', emoji: '🛡️', rarity: 'Basic', apCost: 1, effect: { kind: 'block', power: 8 }, description: 'Brace for impact. Absorbs the next hit.' },
  peck: { id: 'peck', name: 'Peck', emoji: '🐦', rarity: 'Basic', apCost: 1, effect: { kind: 'attack', power: 5 }, description: 'A fast jab. Flyers love it.' },
  nibble: { id: 'nibble', name: 'Nibble', emoji: '🌿', rarity: 'Basic', apCost: 1, effect: { kind: 'heal', power: 6 }, description: 'A small graze of healing.' },

  // ── Common ─────────────────────────────────────────────────────────────────
  bite: { id: 'bite', name: 'Bite', emoji: '🦷', rarity: 'Common', apCost: 2, effect: { kind: 'attack', power: 12 }, description: 'A heavier hit for 2 AP.' },
  berry: { id: 'berry', name: 'Berry Snack', emoji: '🍓', rarity: 'Common', apCost: 1, effect: { kind: 'heal', power: 10 }, description: 'Restore HP mid-battle.' },
  roar: { id: 'roar', name: 'Battle Roar', emoji: '📣', rarity: 'Common', apCost: 1, effect: { kind: 'buff', stat: 'attack', amount: 4, turns: 3 }, description: 'Raise Attack for 3 turns.' },
  fortify: { id: 'fortify', name: 'Fortify', emoji: '🧱', rarity: 'Common', apCost: 2, effect: { kind: 'buff', stat: 'defense', amount: 5, turns: 3 }, description: 'Raise Defense for 3 turns.' },
  pounce: { id: 'pounce', name: 'Pounce', emoji: '🐅', rarity: 'Common', apCost: 2, effect: { kind: 'attack', power: 11 }, description: 'Leap in for a solid strike.' },
  talon: { id: 'talon', name: 'Talon Dive', emoji: '🦅', rarity: 'Common', apCost: 2, effect: { kind: 'attack', power: 13 }, description: 'A diving flyer attack.' },
  shield_bash: { id: 'shield_bash', name: 'Shield Bash', emoji: '🛡️', rarity: 'Common', apCost: 2, effect: { kind: 'attack', power: 9 }, description: 'Strike and stagger.' },

  // ── Rare ───────────────────────────────────────────────────────────────────
  gust: { id: 'gust', name: 'Wing Gust', emoji: '🌪️', rarity: 'Rare', apCost: 2, effect: { kind: 'status', status: 'stun', turns: 1, power: 4 }, description: 'Light damage and stuns for a turn.' },
  venom: { id: 'venom', name: 'Venom Spit', emoji: '🧪', rarity: 'Rare', apCost: 2, effect: { kind: 'status', status: 'poison', turns: 3, power: 4 }, description: 'Deals damage over 3 turns.' },
  ember: { id: 'ember', name: 'Ember', emoji: '🔥', rarity: 'Rare', apCost: 2, effect: { kind: 'status', status: 'burn', turns: 3, power: 5 }, description: 'Sets the target alight.' },
  frost: { id: 'frost', name: 'Frost Bite', emoji: '❄️', rarity: 'Rare', apCost: 3, effect: { kind: 'status', status: 'stun', turns: 1, power: 10 }, description: 'Heavy hit that freezes briefly.' },
  rally: { id: 'rally', name: 'Rally Cry', emoji: '⚔️', rarity: 'Rare', apCost: 2, effect: { kind: 'buff', stat: 'attack', amount: 7, turns: 3 }, description: 'A big Attack boost.' },
  regen: { id: 'regen', name: 'Regenerate', emoji: '💚', rarity: 'Rare', apCost: 3, effect: { kind: 'heal', power: 22 }, description: 'Restore a large amount of HP.' },
  pierce: { id: 'pierce', name: 'Piercing Strike', emoji: '🗡️', rarity: 'Rare', apCost: 3, effect: { kind: 'attack', power: 20 }, description: 'A powerful focused blow.' },

  // ── Legendary ────────────────────────────────────────────────────────────
  meteor: { id: 'meteor', name: 'Meteor Strike', emoji: '☄️', rarity: 'Legendary', apCost: 4, effect: { kind: 'attack', power: 30 }, description: 'A devastating blow. Boss-drop only.' },
  tempest: { id: 'tempest', name: 'Tempest', emoji: '🌩️', rarity: 'Legendary', apCost: 4, effect: { kind: 'status', status: 'stun', turns: 2, power: 18 }, description: 'Storm of damage; stuns for 2 turns.' },
  inferno: { id: 'inferno', name: 'Inferno', emoji: '🌋', rarity: 'Legendary', apCost: 4, effect: { kind: 'status', status: 'burn', turns: 4, power: 9 }, description: 'Engulf the foe in lasting flame.' },
  ancient_ward: { id: 'ancient_ward', name: 'Ancient Ward', emoji: '✨', rarity: 'Legendary', apCost: 3, effect: { kind: 'block', power: 30 }, description: 'A near-impenetrable barrier.' },
};

export const cardList = Object.values(CARDS);
