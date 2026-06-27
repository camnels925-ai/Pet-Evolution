import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MAX_LEVEL, TIERS } from '../engine/levels';
import { useGame } from '../state/GameContext';
import { C } from '../theme';

export default function LevelMapScreen() {
  const { go, player, setCurrentLevel } = useGame();
  const highest = player.highestLevel;

  function play(level: number) {
    if (level > highest) return;
    setCurrentLevel(level);
    go('battle');
  }

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <Text style={styles.back} onPress={() => go('menu')}>‹ Hub</Text>
        <Text style={styles.title}>World Map</Text>
        <Text style={styles.progress}>{Math.min(highest, MAX_LEVEL)}/{MAX_LEVEL}</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 18 }}>
        {TIERS.map((tier) => {
          const tierUnlocked = highest >= tier.range[0];
          return (
            <View key={tier.id} style={[styles.tier, { borderColor: tier.color }]}>
              <View style={[styles.tierHeader, { backgroundColor: tier.color }]}>
                <Text style={styles.tierName}>{tier.emoji} {tier.name}</Text>
                <Text style={styles.tierRange}>Lv {tier.range[0]}–{tier.range[1]}</Text>
              </View>
              <Text style={styles.tierBlurb}>{tier.blurb}</Text>
              <View style={styles.levelGrid}>
                {range(tier.range[0], tier.range[1]).map((lvl) => {
                  const unlocked = lvl <= highest;
                  const isNext = lvl === highest;
                  const cleared = lvl < highest;
                  return (
                    <Pressable
                      key={lvl}
                      onPress={() => play(lvl)}
                      disabled={!unlocked}
                      style={[
                        styles.node,
                        cleared && { backgroundColor: tier.color, borderColor: tier.color },
                        isNext && { borderColor: C.AM, borderWidth: 3 },
                        !unlocked && styles.nodeLocked,
                      ]}
                    >
                      <Text style={[styles.nodeText, cleared && { color: C.WHITE }, !unlocked && { color: '#9ca3af' }]}>
                        {unlocked ? lvl : '🔒'}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              {!tierUnlocked && <Text style={styles.locked}>Clear earlier levels to unlock this biome.</Text>}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

function range(lo: number, hi: number): number[] {
  return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.BG },
  top: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: C.WHITE, borderBottomWidth: 1, borderBottomColor: '#e5e7eb',
  },
  back: { color: C.G, fontWeight: '800', fontSize: 16, width: 60 },
  title: { fontSize: 18, fontWeight: '900', color: C.TX },
  progress: { width: 60, textAlign: 'right', fontWeight: '800', color: C.G },
  tier: { backgroundColor: C.WHITE, borderRadius: 16, borderWidth: 2, overflow: 'hidden' },
  tierHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 12 },
  tierName: { color: C.WHITE, fontWeight: '900', fontSize: 16 },
  tierRange: { color: 'rgba(255,255,255,0.85)', fontWeight: '700', fontSize: 13 },
  tierBlurb: { fontSize: 12, color: C.SM, paddingHorizontal: 14, paddingTop: 10 },
  levelGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 14 },
  node: {
    width: 44, height: 44, borderRadius: 12, borderWidth: 2, borderColor: '#d1d5db',
    backgroundColor: C.WHITE, alignItems: 'center', justifyContent: 'center',
  },
  nodeLocked: { backgroundColor: '#f3f4f6', borderColor: '#e5e7eb' },
  nodeText: { fontWeight: '800', fontSize: 14, color: C.TX },
  locked: { fontSize: 12, color: C.SM, fontStyle: 'italic', padding: 14, paddingTop: 0 },
});
