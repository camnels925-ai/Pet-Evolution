// ─────────────────────────────────────────────────────────────────────────────
// Combat engine — pure functions, no UI. This is the same logic the shipped
// game will use; the prototype just renders the results.
//
// Turn model (from the GDD "card battle engine spec"):
//   • Each turn the active side has a pool of Action Points (AP).
//   • Playing a card spends its apCost. You may play multiple cards per turn
//     until you run out of AP or choose to end the turn.
//   • Damage = max(1, attackPower + attacker.attack - defender.defense - block)
//   • Statuses (poison/burn) tick at the start of the owner's turn.
// ─────────────────────────────────────────────────────────────────────────────

import { Card, Combatant, Enemy, Pet, Stats } from '../types';
import { CARDS } from '../data/cards';

export const MAX_AP = 4;

export function makePlayerCombatant(pet: Pet, armorBonus = 0): Combatant {
  const s = pet.baseStats;
  return {
    id: pet.id,
    name: pet.name,
    emoji: pet.emoji,
    stats: { ...s, defense: s.defense + armorBonus },
    hp: s.hp,
    maxHp: s.hp,
    block: 0,
    statuses: [],
    isPlayer: true,
  };
}

export function makeEnemyCombatant(enemy: Enemy): Combatant {
  return {
    id: enemy.id,
    name: enemy.name,
    emoji: enemy.emoji,
    stats: { ...enemy.stats },
    hp: enemy.stats.hp,
    maxHp: enemy.stats.hp,
    block: 0,
    statuses: [],
    isPlayer: false,
  };
}

export interface CardResult {
  log: string;
  attacker: Combatant;
  defender: Combatant;
}

/** Apply a single card from `attacker` to `defender`. Returns new copies. */
export function playCard(card: Card, attacker: Combatant, defender: Combatant): CardResult {
  const a = clone(attacker);
  const d = clone(defender);
  let log = '';

  switch (card.effect.kind) {
    case 'attack': {
      const dmg = Math.max(1, card.effect.power + a.stats.attack - d.stats.defense - d.block);
      d.block = Math.max(0, d.block - card.effect.power);
      d.hp = Math.max(0, d.hp - dmg);
      log = `${a.name} used ${card.name} — ${dmg} damage!`;
      break;
    }
    case 'heal': {
      const before = a.hp;
      a.hp = Math.min(a.maxHp, a.hp + card.effect.power);
      log = `${a.name} used ${card.name} — healed ${a.hp - before} HP.`;
      break;
    }
    case 'block': {
      a.block += card.effect.power;
      log = `${a.name} used ${card.name} — +${card.effect.power} block.`;
      break;
    }
    case 'buff': {
      a.stats[card.effect.stat] += card.effect.amount;
      log = `${a.name} used ${card.name} — ${card.effect.stat} up!`;
      break;
    }
    case 'status': {
      const dmg = Math.max(1, card.effect.power + a.stats.attack - d.stats.defense);
      d.hp = Math.max(0, d.hp - dmg);
      d.statuses.push({ status: card.effect.status, turns: card.effect.turns, power: card.effect.power });
      log = `${a.name} used ${card.name} — ${dmg} damage + ${card.effect.status}!`;
      break;
    }
  }
  return { log, attacker: a, defender: d };
}

/** Tick poison/burn at the start of a combatant's turn. */
export function tickStatuses(c: Combatant): { combatant: Combatant; logs: string[] } {
  const next = clone(c);
  const logs: string[] = [];
  next.block = 0; // block only lasts one turn
  next.statuses = next.statuses
    .map((s) => {
      if (s.status === 'poison' || s.status === 'burn') {
        next.hp = Math.max(0, next.hp - s.power);
        logs.push(`${next.name} takes ${s.power} ${s.status} damage.`);
      }
      return { ...s, turns: s.turns - 1 };
    })
    .filter((s) => s.turns > 0);
  return { combatant: next, logs };
}

export function isStunned(c: Combatant): boolean {
  return c.statuses.some((s) => s.status === 'stun');
}

/** Very simple enemy AI: pick the highest-power affordable move. */
export function chooseEnemyCard(enemy: Combatant, moves: string[], ap: number): Card | null {
  const affordable = moves
    .map((id) => CARDS[id])
    .filter((c): c is Card => !!c && c.apCost <= ap)
    .sort((x, y) => power(y) - power(x));
  return affordable[0] ?? null;
}

function power(c: Card): number {
  return c.effect.kind === 'attack' || c.effect.kind === 'status' ? c.effect.power : 0;
}

function clone(c: Combatant): Combatant {
  return { ...c, stats: { ...c.stats }, statuses: c.statuses.map((s) => ({ ...s })) };
}

export type { Stats };
