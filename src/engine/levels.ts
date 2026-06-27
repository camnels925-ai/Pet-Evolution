// ─────────────────────────────────────────────────────────────────────────────
// World & level generation. 100 levels grouped into six biome tiers (matching
// the GDD breakdown). Each level produces a scaled wave of enemies ending in a
// mini-boss then a boss. Generation is seeded by level number → reproducible.
// ─────────────────────────────────────────────────────────────────────────────

import { Enemy, Stats } from '../types';

export interface Archetype {
  name: string;
  emoji: string;
  base: Stats;
  moves: string[];
}

export interface BiomeTier {
  id: string;
  name: string;
  emoji: string;
  color: string;
  range: [number, number];
  blurb: string;
  regulars: Archetype[];
  miniBoss: Archetype;
  boss: Archetype;
}

export const TIERS: BiomeTier[] = [
  {
    id: 'forest', name: 'Forest', emoji: '🌲', color: '#155e3a', range: [1, 15],
    blurb: 'Tutorial woods. Basic land enemies.',
    regulars: [
      { name: 'Forest Slime', emoji: '🟢', base: { hp: 26, attack: 8, defense: 2, speed: 6 }, moves: ['scratch'] },
      { name: 'Wild Boar', emoji: '🐗', base: { hp: 38, attack: 10, defense: 4, speed: 9 }, moves: ['bite', 'scratch'] },
      { name: 'Sparrow', emoji: '🐦', base: { hp: 30, attack: 9, defense: 2, speed: 12 }, moves: ['peck'] },
    ],
    miniBoss: { name: 'Dire Wolf', emoji: '🐺', base: { hp: 72, attack: 13, defense: 6, speed: 13 }, moves: ['bite', 'roar'] },
    boss: { name: 'Grove Guardian', emoji: '🐻', base: { hp: 130, attack: 17, defense: 9, speed: 8 }, moves: ['bite', 'roar', 'venom'] },
  },
  {
    id: 'desert', name: 'Desert', emoji: '🏜️', color: '#d97706', range: [16, 30],
    blurb: 'Heat hazards and faster enemies.',
    regulars: [
      { name: 'Sand Scorpion', emoji: '🦂', base: { hp: 40, attack: 12, defense: 5, speed: 12 }, moves: ['venom', 'scratch'] },
      { name: 'Dust Lizard', emoji: '🦎', base: { hp: 44, attack: 11, defense: 6, speed: 13 }, moves: ['bite'] },
      { name: 'Vulture', emoji: '🦅', base: { hp: 42, attack: 13, defense: 4, speed: 14 }, moves: ['talon'] },
    ],
    miniBoss: { name: 'Cobra King', emoji: '🐍', base: { hp: 90, attack: 16, defense: 7, speed: 15 }, moves: ['venom', 'bite'] },
    boss: { name: 'Sandworm', emoji: '🪱', base: { hp: 160, attack: 19, defense: 11, speed: 9 }, moves: ['pierce', 'venom', 'bite'] },
  },
  {
    id: 'ocean', name: 'Ocean', emoji: '🌊', color: '#0f766e', range: [31, 50],
    blurb: 'Flying enemies introduced; water combat.',
    regulars: [
      { name: 'Pincer Crab', emoji: '🦀', base: { hp: 55, attack: 12, defense: 12, speed: 7 }, moves: ['shield_bash'] },
      { name: 'Sting Ray', emoji: '🐠', base: { hp: 50, attack: 14, defense: 6, speed: 13 }, moves: ['gust'] },
      { name: 'Gull', emoji: '🐦', base: { hp: 48, attack: 13, defense: 5, speed: 15 }, moves: ['talon'] },
    ],
    miniBoss: { name: 'Reef Shark', emoji: '🦈', base: { hp: 110, attack: 18, defense: 9, speed: 14 }, moves: ['pierce', 'bite'] },
    boss: { name: 'Tidemother', emoji: '🐙', base: { hp: 200, attack: 21, defense: 12, speed: 10 }, moves: ['frost', 'pierce', 'gust'] },
  },
  {
    id: 'mountain', name: 'Mountain', emoji: '🏔️', color: '#6d28d9', range: [51, 70],
    blurb: 'Mixed land + flying battles, wind hazards.',
    regulars: [
      { name: 'Rock Ram', emoji: '🐏', base: { hp: 70, attack: 15, defense: 12, speed: 9 }, moves: ['shield_bash', 'bite'] },
      { name: 'Frost Lynx', emoji: '🐈', base: { hp: 64, attack: 17, defense: 8, speed: 15 }, moves: ['frost', 'pounce'] },
      { name: 'Mountain Hawk', emoji: '🦅', base: { hp: 60, attack: 18, defense: 6, speed: 17 }, moves: ['talon', 'gust'] },
    ],
    miniBoss: { name: 'Storm Condor', emoji: '🦅', base: { hp: 140, attack: 21, defense: 10, speed: 16 }, moves: ['tempest', 'talon'] },
    boss: { name: 'Avalanche Yak', emoji: '🐂', base: { hp: 240, attack: 23, defense: 16, speed: 8 }, moves: ['frost', 'pierce', 'shield_bash'] },
  },
  {
    id: 'volcanic', name: 'Volcanic', emoji: '🌋', color: '#be123c', range: [71, 90],
    blurb: 'Boss-rush difficulty, rare drop boost.',
    regulars: [
      { name: 'Ember Imp', emoji: '🔥', base: { hp: 80, attack: 19, defense: 8, speed: 14 }, moves: ['ember', 'scratch'] },
      { name: 'Lava Beetle', emoji: '🪲', base: { hp: 95, attack: 17, defense: 16, speed: 8 }, moves: ['ember', 'shield_bash'] },
      { name: 'Cinder Bat', emoji: '🦇', base: { hp: 72, attack: 20, defense: 7, speed: 18 }, moves: ['ember', 'talon'] },
    ],
    miniBoss: { name: 'Magma Drake', emoji: '🐲', base: { hp: 180, attack: 24, defense: 13, speed: 14 }, moves: ['inferno', 'pierce'] },
    boss: { name: 'Volcano Titan', emoji: '🌋', base: { hp: 300, attack: 27, defense: 18, speed: 10 }, moves: ['inferno', 'meteor', 'pierce'] },
  },
  {
    id: 'final', name: 'Final Realm', emoji: '🌌', color: '#1c1917', range: [91, 100],
    blurb: 'Legendary-tier generated content. The hardest.',
    regulars: [
      { name: 'Void Wraith', emoji: '👻', base: { hp: 110, attack: 24, defense: 12, speed: 16 }, moves: ['pierce', 'frost'] },
      { name: 'Star Serpent', emoji: '🐉', base: { hp: 130, attack: 26, defense: 14, speed: 15 }, moves: ['tempest', 'venom'] },
      { name: 'Celestial Hawk', emoji: '🦅', base: { hp: 105, attack: 27, defense: 10, speed: 20 }, moves: ['tempest', 'talon'] },
    ],
    miniBoss: { name: 'Eclipse Knight', emoji: '⚔️', base: { hp: 240, attack: 30, defense: 18, speed: 16 }, moves: ['meteor', 'pierce'] },
    boss: { name: 'The Devourer', emoji: '🌌', base: { hp: 420, attack: 34, defense: 22, speed: 12 }, moves: ['meteor', 'inferno', 'tempest'] },
  },
];

export const MAX_LEVEL = 100;

export function tierForLevel(level: number): BiomeTier {
  return TIERS.find((t) => level >= t.range[0] && level <= t.range[1]) ?? TIERS[TIERS.length - 1];
}

export interface LevelConfig {
  level: number;
  tier: BiomeTier;
  wave: Enemy[];
}

// Deterministic PRNG so a given level always generates the same wave.
function rng(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scaleStats(base: Stats, factor: number): Stats {
  return {
    hp: Math.round(base.hp * factor),
    attack: Math.round(base.attack * factor),
    defense: Math.round(base.defense * factor),
    speed: base.speed,
  };
}

export function generateLevel(level: number): LevelConfig {
  const tier = tierForLevel(level);
  const rand = rng(level);
  // Difficulty climbs steadily within and across tiers.
  const factor = 1 + (level - tier.range[0]) * 0.04 + (tier.range[0] - 1) * 0.015;

  const regularCount = 2 + Math.floor(rand() * 2); // 2–3 regular enemies
  const wave: Enemy[] = [];
  for (let i = 0; i < regularCount; i++) {
    const arch = tier.regulars[Math.floor(rand() * tier.regulars.length)];
    wave.push(toEnemy(arch, 'regular', factor, `${tier.id}-r${level}-${i}`));
  }
  wave.push(toEnemy(tier.miniBoss, 'mini-boss', factor, `${tier.id}-mb${level}`));
  wave.push(toEnemy(tier.boss, 'boss', factor, `${tier.id}-b${level}`));
  return { level, tier, wave };
}

function toEnemy(arch: Archetype, role: Enemy['role'], factor: number, id: string): Enemy {
  return {
    id,
    name: arch.name,
    emoji: arch.emoji,
    role,
    stats: scaleStats(arch.base, factor),
    moves: arch.moves,
  };
}
