import React, { useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Bar } from '../components/ui';
import { CARDS } from '../data/cards';
import { ENEMIES, FOREST_LEVEL_WAVE } from '../data/enemies';
import {
  MAX_AP,
  chooseEnemyCard,
  isStunned,
  makeEnemyCombatant,
  makePlayerCombatant,
  playCard,
  tickStatuses,
} from '../engine/combat';
import { useGame } from '../state/GameContext';
import { Combatant, effectiveStats } from '../types';
import { C, RARITY_COLOR } from '../theme';

const ROLE_LABEL: Record<string, string> = {
  regular: 'Enemy',
  'mini-boss': '💀 Mini-Boss',
  boss: '🔥 Boss',
};

export default function BattleScreen() {
  const { selectedPet, go, player: playerState } = useGame();
  const [waveIdx, setWaveIdx] = useState(0);
  const [player, setPlayer] = useState<Combatant>(() =>
    makePlayerCombatant(selectedPet, effectiveStats(selectedPet.baseStats, playerState.petBonuses[selectedPet.id]))
  );
  const [enemy, setEnemy] = useState<Combatant>(() =>
    makeEnemyCombatant(ENEMIES[FOREST_LEVEL_WAVE[0]])
  );
  const [ap, setAp] = useState(MAX_AP);
  const [turn, setTurn] = useState<'player' | 'enemy'>('player');
  const [log, setLog] = useState<string[]>(['A wild Forest Slime appears!']);
  const [outcome, setOutcome] = useState<'fighting' | 'won' | 'lost'>('fighting');
  const enemyDef = ENEMIES[FOREST_LEVEL_WAVE[waveIdx]];
  const logRef = useRef<ScrollView>(null);

  const hand = useMemo(
    () => selectedPet.loadout.map((id) => CARDS[id]),
    [selectedPet]
  );

  function pushLog(...lines: string[]) {
    setLog((l) => [...l, ...lines]);
    setTimeout(() => logRef.current?.scrollToEnd({ animated: true }), 30);
  }

  function onPlayCard(cardId: string) {
    if (turn !== 'player' || outcome !== 'fighting') return;
    const card = CARDS[cardId];
    if (card.apCost > ap) {
      pushLog(`Not enough AP for ${card.name} (needs ${card.apCost}).`);
      return;
    }
    const res = playCard(card, player, enemy);
    setPlayer(res.attacker);
    setEnemy(res.defender);
    setAp((a) => a - card.apCost);
    pushLog(res.log);

    if (res.defender.hp <= 0) {
      handleEnemyDefeated();
    }
  }

  function handleEnemyDefeated() {
    pushLog(`${enemy.name} is defeated!`);
    const nextIdx = waveIdx + 1;
    if (nextIdx >= FOREST_LEVEL_WAVE.length) {
      setOutcome('won');
      pushLog('🚪 The Portal opens!');
      return;
    }
    setTimeout(() => {
      const nextEnemy = makeEnemyCombatant(ENEMIES[FOREST_LEVEL_WAVE[nextIdx]]);
      setWaveIdx(nextIdx);
      setEnemy(nextEnemy);
      setAp(MAX_AP);
      setTurn('player');
      pushLog(`${ROLE_LABEL[nextEnemy_roleOf(nextIdx)]} — ${nextEnemy.name} blocks the path!`);
    }, 600);
  }

  function endTurn() {
    if (turn !== 'player' || outcome !== 'fighting') return;
    setTurn('enemy');
    setTimeout(runEnemyTurn, 500);
  }

  function runEnemyTurn() {
    // Status tick on the enemy at start of its turn.
    let curEnemy = enemy;
    const ticked = tickStatuses(curEnemy);
    curEnemy = ticked.combatant;
    if (ticked.logs.length) pushLog(...ticked.logs);
    setEnemy(curEnemy);

    if (curEnemy.hp <= 0) {
      handleEnemyDefeated();
      return;
    }
    if (isStunned(curEnemy)) {
      pushLog(`${curEnemy.name} is stunned and skips its turn.`);
      startPlayerTurn(player, curEnemy);
      return;
    }

    let enemyAp = MAX_AP;
    let p = player;
    let e = curEnemy;
    const acts: string[] = [];
    // Enemy plays cards until it runs out of useful AP.
    while (enemyAp > 0) {
      const card = chooseEnemyCard(e, enemyDef.moves, enemyAp);
      if (!card) break;
      const res = playCard(card, e, p);
      e = res.attacker;
      p = res.defender;
      enemyAp -= card.apCost;
      acts.push(res.log);
      if (p.hp <= 0) break;
    }
    setEnemy(e);
    setPlayer(p);
    pushLog(...acts);

    if (p.hp <= 0) {
      setOutcome('lost');
      pushLog(`${p.name} has fallen...`);
      return;
    }
    startPlayerTurn(p, e);
  }

  function startPlayerTurn(p: Combatant, e: Combatant) {
    const ticked = tickStatuses(p);
    if (ticked.logs.length) pushLog(...ticked.logs);
    setPlayer(ticked.combatant);
    if (ticked.combatant.hp <= 0) {
      setOutcome('lost');
      pushLog(`${p.name} succumbs...`);
      return;
    }
    setAp(MAX_AP);
    setTurn('player');
  }

  return (
    <View style={styles.root}>
      {/* Top bar */}
      <View style={styles.top}>
        <Text style={styles.exit} onPress={() => go('menu')}>✕ Retreat</Text>
        <Text style={styles.levelTag}>Forest · Lv 1</Text>
        <Text style={styles.wave}>{waveIdx + 1}/{FOREST_LEVEL_WAVE.length}</Text>
      </View>

      {/* Arena */}
      <View style={styles.arena}>
        <CombatantView c={enemy} role={ROLE_LABEL[enemyDef.role]} align="right" />
        <Text style={styles.vs}>VS</Text>
        <CombatantView c={player} role="Your Pet" align="left" />
      </View>

      {/* Battle log */}
      <ScrollView ref={logRef} style={styles.log} contentContainerStyle={{ padding: 10 }}>
        {log.map((l, i) => (
          <Text key={i} style={styles.logLine}>{l}</Text>
        ))}
      </ScrollView>

      {/* Outcome overlay */}
      {outcome !== 'fighting' && (
        <View style={styles.overlay}>
          <Text style={styles.overlayEmoji}>{outcome === 'won' ? '🚪' : '💀'}</Text>
          <Text style={styles.overlayTitle}>{outcome === 'won' ? 'Victory!' : 'Defeated'}</Text>
          <Pressable
            style={styles.overlayBtn}
            onPress={() => (outcome === 'won' ? go('portal') : go('menu'))}
          >
            <Text style={styles.overlayBtnText}>
              {outcome === 'won' ? 'Enter Portal →' : 'Back to Hub'}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Hand + AP */}
      <View style={styles.handBar}>
        <View style={styles.apRow}>
          <Text style={styles.apLabel}>AP</Text>
          {Array.from({ length: MAX_AP }).map((_, i) => (
            <View key={i} style={[styles.apPip, i < ap && styles.apPipFull]} />
          ))}
          <View style={{ flex: 1 }} />
          <Pressable style={styles.endBtn} onPress={endTurn}>
            <Text style={styles.endBtnText}>End Turn ⟳</Text>
          </Pressable>
        </View>
        <View style={styles.hand}>
          {hand.map((card, i) => {
            const affordable = card.apCost <= ap && turn === 'player' && outcome === 'fighting';
            return (
              <Pressable
                key={i}
                onPress={() => onPlayCard(card.id)}
                style={[
                  styles.card,
                  { borderColor: RARITY_COLOR[card.rarity] },
                  !affordable && styles.cardDisabled,
                ]}
              >
                <View style={[styles.apBadge, { backgroundColor: RARITY_COLOR[card.rarity] }]}>
                  <Text style={styles.apBadgeText}>{card.apCost}</Text>
                </View>
                <Text style={styles.cardEmoji}>{card.emoji}</Text>
                <Text style={styles.cardName}>{card.name}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>{card.description}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

function nextEnemy_roleOf(idx: number): string {
  return ENEMIES[FOREST_LEVEL_WAVE[idx]].role;
}

function CombatantView({
  c,
  role,
  align,
}: {
  c: Combatant;
  role: string;
  align: 'left' | 'right';
}) {
  return (
    <View style={[styles.combatant, align === 'right' && { alignItems: 'flex-end' }]}>
      <Text style={styles.roleTag}>{role}</Text>
      <Text style={styles.combEmoji}>{c.emoji}</Text>
      <Text style={styles.combName}>{c.name}</Text>
      <View style={styles.hpRow}>
        <Bar value={c.hp} max={c.maxHp} color={c.isPlayer ? C.G : C.RM} />
      </View>
      <Text style={styles.hpText}>{c.hp}/{c.maxHp} HP</Text>
      <View style={styles.statusRow}>
        {c.block > 0 && <Text style={styles.statusChip}>🛡️ {c.block}</Text>}
        {c.statuses.map((s, i) => (
          <Text key={i} style={styles.statusChip}>
            {s.status === 'poison' ? '🧪' : s.status === 'stun' ? '💫' : '🔥'} {s.turns}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b3d24' },
  top: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  exit: { color: C.WHITE, fontWeight: '700', fontSize: 14 },
  levelTag: { color: '#a7f3d0', fontWeight: '800', fontSize: 14 },
  wave: { color: C.WHITE, fontWeight: '800', fontSize: 14 },
  arena: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 20 },
  vs: { color: '#fcd34d', fontWeight: '900', fontSize: 18 },
  combatant: { width: 200, alignItems: 'flex-start' },
  roleTag: { color: '#a7f3d0', fontSize: 12, fontWeight: '800', marginBottom: 4 },
  combEmoji: { fontSize: 72 },
  combName: { color: C.WHITE, fontWeight: '900', fontSize: 18, marginTop: 2 },
  hpRow: { width: '100%', marginTop: 8 },
  hpText: { color: '#d1fae5', fontSize: 12, fontWeight: '700', marginTop: 4 },
  statusRow: { flexDirection: 'row', gap: 6, marginTop: 6, flexWrap: 'wrap' },
  statusChip: { color: C.WHITE, fontSize: 12, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  log: {
    maxHeight: 96, backgroundColor: 'rgba(0,0,0,0.25)', marginHorizontal: 16, borderRadius: 10,
  },
  logLine: { color: '#e5e7eb', fontSize: 13, lineHeight: 19 },
  handBar: { backgroundColor: '#062c1a', padding: 12, paddingBottom: 18 },
  apRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  apLabel: { color: '#fcd34d', fontWeight: '900', fontSize: 13, marginRight: 4 },
  apPip: { width: 22, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.2)' },
  apPipFull: { backgroundColor: '#fcd34d' },
  endBtn: { backgroundColor: C.AM, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 16 },
  endBtnText: { color: C.WHITE, fontWeight: '800', fontSize: 13 },
  hand: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  card: {
    width: 130, height: 150, backgroundColor: C.WHITE, borderRadius: 12, borderWidth: 2,
    padding: 10, alignItems: 'center',
  },
  cardDisabled: { opacity: 0.4 },
  apBadge: { position: 'absolute', top: 6, left: 6, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  apBadgeText: { color: C.WHITE, fontWeight: '900', fontSize: 12 },
  cardEmoji: { fontSize: 34, marginTop: 6 },
  cardName: { fontWeight: '900', fontSize: 14, color: C.TX, marginTop: 2 },
  cardDesc: { fontSize: 10, color: C.SM, textAlign: 'center', marginTop: 2 },
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)', alignItems: 'center', justifyContent: 'center',
  },
  overlayEmoji: { fontSize: 90 },
  overlayTitle: { color: C.WHITE, fontSize: 34, fontWeight: '900', marginVertical: 12 },
  overlayBtn: { backgroundColor: C.G, borderRadius: 999, paddingVertical: 14, paddingHorizontal: 30 },
  overlayBtnText: { color: C.WHITE, fontWeight: '800', fontSize: 16 },
});
