import { Pet, PetType } from '../types';

// ─────────────────────────────────────────────────────────────────────────────
// The full 50-pet roster. Defined compactly as tuples, then expanded to Pet
// objects. The first six ids are kept stable so existing save files still
// resolve their selected/upgraded pet.
//
// Tuple: [id, name, emoji, type, hp, atk, def, spd, loadoutTemplate]
// ─────────────────────────────────────────────────────────────────────────────

type LoadoutKey =
  | 'landBruiser' | 'landTank' | 'landStriker' | 'landVenom'
  | 'flyingSwift' | 'flyingCaster' | 'flyingApex' | 'apex';

const LOADOUTS: Record<LoadoutKey, string[]> = {
  landBruiser: ['scratch', 'bite', 'guard', 'berry', 'roar'],
  landTank: ['scratch', 'guard', 'fortify', 'berry', 'shield_bash'],
  landStriker: ['scratch', 'pounce', 'bite', 'berry', 'rally'],
  landVenom: ['scratch', 'venom', 'bite', 'guard', 'berry'],
  flyingSwift: ['peck', 'talon', 'gust', 'nibble', 'guard'],
  flyingCaster: ['peck', 'gust', 'ember', 'nibble', 'regen'],
  flyingApex: ['talon', 'tempest', 'gust', 'regen', 'guard'],
  apex: ['bite', 'meteor', 'pierce', 'regen', 'guard'],
};

type Row = [string, string, string, PetType, number, number, number, number, LoadoutKey];

const ROWS: Row[] = [
  // Starters (stable ids)
  ['fennec', 'Fennec', '🦊', 'land', 60, 12, 6, 14, 'landStriker'],
  ['tortoise', 'Tortoise', '🐢', 'land', 110, 8, 16, 5, 'landTank'],
  ['falcon', 'Falcon', '🦅', 'flying', 55, 15, 5, 18, 'flyingSwift'],
  ['viper', 'Viper', '🐍', 'land', 65, 13, 7, 13, 'landVenom'],
  ['owl', 'Owl', '🦉', 'flying', 70, 11, 8, 12, 'flyingCaster'],
  ['dragon', 'Drake', '🐉', 'flying', 90, 18, 10, 11, 'apex'],
  // Forest tier
  ['wolfpup', 'Wolf Pup', '🐺', 'land', 62, 13, 6, 13, 'landStriker'],
  ['boarling', 'Boarling', '🐗', 'land', 80, 12, 9, 8, 'landBruiser'],
  ['hedgehog', 'Hedgehog', '🦔', 'land', 70, 9, 14, 7, 'landTank'],
  ['squirrel', 'Squirrel', '🐿️', 'land', 50, 11, 5, 16, 'landStriker'],
  ['robin', 'Robin', '🐦', 'flying', 48, 12, 4, 17, 'flyingSwift'],
  ['frog', 'Frog', '🐸', 'land', 64, 10, 8, 11, 'landVenom'],
  ['deer', 'Deer', '🦌', 'land', 78, 11, 9, 13, 'landBruiser'],
  ['bat', 'Bat', '🦇', 'flying', 52, 13, 5, 16, 'flyingCaster'],
  // Desert tier
  ['camel', 'Camel', '🐫', 'land', 105, 11, 13, 7, 'landTank'],
  ['scorpion', 'Scorpion', '🦂', 'land', 66, 15, 8, 12, 'landVenom'],
  ['cobra', 'Cobra', '🐍', 'land', 70, 16, 6, 14, 'landVenom'],
  ['vulture', 'Vulture', '🦅', 'flying', 72, 14, 7, 13, 'flyingApex'],
  ['lizard', 'Lizard', '🦎', 'land', 60, 13, 7, 15, 'landStriker'],
  ['meerkat', 'Meerkat', '🦫', 'land', 58, 12, 6, 16, 'landStriker'],
  ['hawk', 'Hawk', '🦅', 'flying', 64, 16, 5, 17, 'flyingSwift'],
  ['beetle', 'Beetle', '🪲', 'land', 74, 10, 15, 6, 'landTank'],
  // Ocean tier
  ['otter', 'Otter', '🦦', 'land', 68, 12, 8, 14, 'landStriker'],
  ['crab', 'Crab', '🦀', 'land', 82, 10, 16, 7, 'landTank'],
  ['seahorse', 'Seahorse', '🐠', 'flying', 56, 13, 6, 15, 'flyingCaster'],
  ['penguin', 'Penguin', '🐧', 'land', 76, 12, 11, 9, 'landBruiser'],
  ['octopus', 'Octopus', '🐙', 'land', 84, 15, 9, 11, 'landVenom'],
  ['seagull', 'Seagull', '🐦', 'flying', 60, 13, 6, 16, 'flyingSwift'],
  ['turtle', 'Sea Turtle', '🐢', 'land', 120, 9, 18, 5, 'landTank'],
  ['dolphin', 'Dolphin', '🐬', 'flying', 80, 15, 8, 15, 'flyingApex'],
  // Mountain tier
  ['goat', 'Mountain Goat', '🐐', 'land', 88, 13, 12, 11, 'landBruiser'],
  ['eagle', 'Eagle', '🦅', 'flying', 78, 17, 7, 16, 'flyingApex'],
  ['ram', 'Ram', '🐏', 'land', 96, 15, 13, 8, 'landBruiser'],
  ['lynx', 'Lynx', '🐈', 'land', 72, 16, 8, 15, 'landStriker'],
  ['condor', 'Condor', '🦅', 'flying', 84, 16, 9, 14, 'flyingApex'],
  ['yak', 'Yak', '🐂', 'land', 115, 13, 16, 6, 'landTank'],
  ['snowfox', 'Snow Fox', '🦊', 'land', 70, 15, 7, 16, 'landStriker'],
  ['owlking', 'Owl King', '🦉', 'flying', 90, 16, 10, 13, 'flyingApex'],
  // Volcanic tier
  ['salamander', 'Salamander', '🦎', 'land', 86, 18, 9, 13, 'landVenom'],
  ['phoenix', 'Phoenix', '🔥', 'flying', 95, 19, 9, 15, 'flyingApex'],
  ['magmaback', 'Magmaback', '🐲', 'land', 130, 16, 18, 6, 'landTank'],
  ['ashwolf', 'Ash Wolf', '🐺', 'land', 92, 19, 10, 14, 'landStriker'],
  ['emberbat', 'Ember Bat', '🦇', 'flying', 80, 17, 7, 16, 'flyingCaster'],
  ['cinderboar', 'Cinder Boar', '🐗', 'land', 110, 17, 14, 8, 'landBruiser'],
  // Final realm (apex / legendary feel)
  ['celestial', 'Celestial Stag', '🦌', 'land', 120, 20, 14, 14, 'apex'],
  ['leviathan', 'Leviathan', '🐉', 'land', 150, 22, 16, 8, 'apex'],
  ['griffin', 'Griffin', '🦅', 'flying', 115, 21, 12, 16, 'flyingApex'],
  ['kraken', 'Kraken', '🐙', 'land', 140, 20, 15, 9, 'apex'],
  ['wyvern', 'Wyvern', '🐲', 'flying', 125, 23, 11, 15, 'flyingApex'],
  ['archon', 'Archon', '✨', 'flying', 135, 24, 14, 14, 'apex'],
];

export const PETS: Pet[] = ROWS.map(([id, name, emoji, type, hp, attack, defense, speed, lk], i) => ({
  id,
  name,
  type,
  emoji,
  baseStats: { hp, attack, defense, speed },
  loadout: LOADOUTS[lk],
  unlocked: i < 3, // first three free; the rest unlock through progression
}));

/** Pets unlocked at a given highest-level milestone (roughly one per 2 levels). */
export function petUnlockedByLevel(petIndex: number, highestLevel: number): boolean {
  if (petIndex < 3) return true;
  return highestLevel >= (petIndex - 2) * 2;
}
