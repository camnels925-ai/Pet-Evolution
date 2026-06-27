import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useGame } from '../state/GameContext';
import { C } from '../theme';
import { Screen } from '../state/GameContext';

const TILES: { screen: Screen; emoji: string; label: string; sub: string; color: string }[] = [
  { screen: 'levelMap', emoji: '⚔️', label: 'Adventure', sub: '100 levels across 6 biomes', color: C.G },
  { screen: 'explore', emoji: '🗺️', label: 'Explore', sub: 'Maze & random encounters', color: C.TL },
  { screen: 'crafting', emoji: '🔨', label: 'Crafting', sub: 'Armor, food & AP items', color: C.AM },
  { screen: 'petSelect', emoji: '🐾', label: 'My Pets', sub: 'Collection & loadouts', color: C.PU },
];

export default function MainMenuScreen() {
  const { go, selectedPet, player } = useGame();
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>PET EVOLUTION</Text>
          <Text style={styles.title}>Adventure Hub</Text>
        </View>
        <Pressable style={styles.petChip} onPress={() => go('petSelect')}>
          <Text style={{ fontSize: 26 }}>{selectedPet.emoji}</Text>
          <View>
            <Text style={styles.petName}>{selectedPet.name}</Text>
            <Text style={styles.petType}>Lv {player.highestLevel} · {selectedPet.type}</Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.grid}>
        {TILES.map((t) => (
          <Pressable
            key={t.screen}
            style={({ pressed }) => [styles.tile, { borderColor: t.color, opacity: pressed ? 0.9 : 1 }]}
            onPress={() => go(t.screen)}
          >
            <View style={[styles.tileBadge, { backgroundColor: t.color }]}>
              <Text style={{ fontSize: 30 }}>{t.emoji}</Text>
            </View>
            <Text style={styles.tileLabel}>{t.label}</Text>
            <Text style={styles.tileSub}>{t.sub}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.BG, padding: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
  kicker: { fontSize: 11, letterSpacing: 2, fontWeight: '800', color: C.SM },
  title: { fontSize: 30, fontWeight: '900', color: C.G },
  petChip: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: C.WHITE, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 14,
    borderWidth: 1, borderColor: '#d1fae5',
  },
  petName: { fontWeight: '800', color: C.TX, fontSize: 14 },
  petType: { fontSize: 11, color: C.SM, textTransform: 'capitalize' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  tile: {
    backgroundColor: C.WHITE, borderRadius: 18, padding: 20, width: 220,
    borderWidth: 2, gap: 4,
  },
  tileBadge: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  tileLabel: { fontSize: 19, fontWeight: '900', color: C.TX },
  tileSub: { fontSize: 13, color: C.SM },
});
