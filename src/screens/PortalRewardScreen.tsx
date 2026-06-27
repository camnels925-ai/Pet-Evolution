import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Btn } from '../components/ui';
import { tierForLevel } from '../engine/levels';
import { useGame } from '../state/GameContext';
import { C } from '../theme';

const UPGRADES = [
  { id: 'hp', emoji: '❤️', label: '+15 Max HP', stat: 'hp' as const, amount: 15 },
  { id: 'atk', emoji: '⚔️', label: '+4 Attack', stat: 'attack' as const, amount: 4 },
  { id: 'def', emoji: '🛡️', label: '+4 Defense', stat: 'defense' as const, amount: 4 },
];

export default function PortalRewardScreen() {
  const { go, selectedPet, setPlayer, currentLevel } = useGame();
  const [picked, setPicked] = useState<string | null>(null);

  function confirm() {
    const upgrade = UPGRADES.find((u) => u.id === picked);
    if (!upgrade) return;
    setPlayer((p) => {
      const prev = p.petBonuses[selectedPet.id] ?? {};
      return {
        ...p,
        highestLevel: Math.max(p.highestLevel, currentLevel + 1),
        gold: p.gold + 50,
        petBonuses: {
          ...p.petBonuses,
          [selectedPet.id]: {
            ...prev,
            [upgrade.stat]: (prev[upgrade.stat] ?? 0) + upgrade.amount,
          },
        },
      };
    });
    go('levelMap');
  }

  const tier = tierForLevel(currentLevel);

  return (
    <View style={styles.root}>
      <Text style={styles.portal}>🚪</Text>
      <Text style={styles.title}>Level {currentLevel} Complete</Text>

      <View style={styles.summary}>
        <Row label="Biome" value={`${tier.emoji} ${tier.name}`} />
        <Row label="Boss defeated" value={`🔥 ${tier.boss.name}`} />
        <Row label="Gold earned" value="+50" />
        <Row label="Next level" value={`Lv ${currentLevel + 1} unlocked`} />
      </View>

      <Text style={styles.choose}>Choose a permanent upgrade for {selectedPet.name}:</Text>
      <View style={styles.upgrades}>
        {UPGRADES.map((u) => (
          <Pressable
            key={u.id}
            onPress={() => setPicked(u.id)}
            style={[styles.upgrade, picked === u.id && styles.upgradePicked]}
          >
            <Text style={styles.upEmoji}>{u.emoji}</Text>
            <Text style={styles.upLabel}>{u.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={{ width: 280, marginTop: 24 }}>
        <Btn label={picked ? 'Claim & Continue →' : 'Pick an upgrade'} onPress={confirm} disabled={!picked} />
      </View>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#1e1b4b', alignItems: 'center', justifyContent: 'center', padding: 24 },
  portal: { fontSize: 80 },
  title: { fontSize: 30, fontWeight: '900', color: C.WHITE, marginBottom: 16 },
  summary: {
    backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 14, padding: 18, width: 340, gap: 8,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowLabel: { color: '#c7d2fe', fontSize: 14 },
  rowValue: { color: C.WHITE, fontSize: 14, fontWeight: '800' },
  choose: { color: C.WHITE, fontSize: 15, fontWeight: '700', marginTop: 24, marginBottom: 12, textAlign: 'center' },
  upgrades: { flexDirection: 'row', gap: 12 },
  upgrade: {
    width: 110, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 16,
    alignItems: 'center', borderWidth: 2, borderColor: 'transparent',
  },
  upgradePicked: { borderColor: '#fcd34d', backgroundColor: 'rgba(252,211,77,0.2)' },
  upEmoji: { fontSize: 34 },
  upLabel: { color: C.WHITE, fontWeight: '800', fontSize: 13, marginTop: 6, textAlign: 'center' },
});
