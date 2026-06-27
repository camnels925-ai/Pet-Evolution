// ─────────────────────────────────────────────────────────────────────────────
// Pet Evolution — core data schemas.
// These mirror the "Technical Architecture" phase of the GDD. They are the
// single source of truth shared by the prototype today and the shipped game
// later. Keep them engine-agnostic (no UI/React types here).
// ─────────────────────────────────────────────────────────────────────────────

export type PetType = 'land' | 'flying';
export type Rarity = 'Basic' | 'Common' | 'Rare' | 'Legendary';

export interface Stats {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
}

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  emoji: string; // placeholder for the realistic 3D model
  baseStats: Stats;
  /** Card ids equipped into the 5-card combat loadout. */
  loadout: string[];
  unlocked: boolean;
}

export type CardEffect =
  | { kind: 'attack'; power: number }
  | { kind: 'heal'; power: number }
  | { kind: 'block'; power: number }
  | { kind: 'buff'; stat: keyof Stats; amount: number; turns: number }
  | { kind: 'status'; status: StatusKind; turns: number; power: number };

export type StatusKind = 'poison' | 'stun' | 'burn';

export interface Card {
  id: string;
  name: string;
  emoji: string;
  rarity: Rarity;
  apCost: number;
  effect: CardEffect;
  description: string;
}

export type EnemyRole = 'regular' | 'mini-boss' | 'boss';

export interface Enemy {
  id: string;
  name: string;
  emoji: string;
  role: EnemyRole;
  stats: Stats;
  /** Simple AI move pool: card ids the enemy can use. */
  moves: string[];
}

export interface ActiveStatus {
  status: StatusKind;
  turns: number;
  power: number;
}

export interface Combatant {
  id: string;
  name: string;
  emoji: string;
  stats: Stats;
  hp: number;
  maxHp: number;
  block: number;
  statuses: ActiveStatus[];
  isPlayer: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  emoji: string;
  category: 'armor' | 'food' | 'ap';
  ingredients: { item: string; qty: number }[];
  description: string;
}

export interface PlayerState {
  selectedPetId: string;
  gold: number;
  ingredients: Record<string, number>;
  completedTutorial: boolean;
  highestLevel: number;
  /** Permanent stat upgrades earned at portals, keyed by pet id. */
  petBonuses: Record<string, Partial<Stats>>;
  /** Pet ids unlocked beyond the default starters. */
  unlockedPets: string[];
}

/** Combine a pet's base stats with any earned portal bonuses. */
export function effectiveStats(base: Stats, bonus?: Partial<Stats>): Stats {
  return {
    hp: base.hp + (bonus?.hp ?? 0),
    attack: base.attack + (bonus?.attack ?? 0),
    defense: base.defense + (bonus?.defense ?? 0),
    speed: base.speed + (bonus?.speed ?? 0),
  };
}
