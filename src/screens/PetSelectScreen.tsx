import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Bar, Btn } from '../components/ui';
import { Pet3D } from '../components/Pet3D';
import { CARDS } from '../data/cards';
import { useGame } from '../state/GameContext';
import { effectiveStats } from '../types';
import { C, RARITY_COLOR } from '../theme';

export default function PetSelectScreen() {
  const { pets, selectedPet, selectPet, go, player } = useGame();
  const stats = effectiveStats(selectedPet.baseStats, player.petBonuses[selectedPet.id]);

  return (
    <View style={styles.root}>
      <View style={styles.topBar}>
        <Text style={styles.back} onPress={() => go('menu')}>‹ Back</Text>
        <Text style={styles.title}>My Pets</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.body}>
        <ScrollView style={styles.list} contentContainerStyle={{ gap: 10, paddingBottom: 20 }}>
          {pets.map((pet) => {
            const active = pet.id === selectedPet.id;
            return (
              <Pressable
                key={pet.id}
                onPress={() => pet.unlocked && selectPet(pet.id)}
                style={[
                  styles.petRow,
                  active && { borderColor: C.G, borderWidth: 2 },
                  !pet.unlocked && { opacity: 0.5 },
                ]}
              >
                <Text style={{ fontSize: 34 }}>{pet.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.petName}>{pet.name}</Text>
                  <Text style={styles.petType}>{pet.unlocked ? pet.type : '🔒 Locked'}</Text>
                </View>
                {active && <Text style={styles.activeTag}>Selected</Text>}
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView style={styles.detail} contentContainerStyle={{ paddingBottom: 24 }}>
          <Pet3D id={selectedPet.id} type={selectedPet.type} emoji={selectedPet.emoji} height={220} />
          <Text style={styles.detailName}>{selectedPet.name}</Text>
          <Text style={styles.detailType}>{selectedPet.type} pet</Text>

          <Text style={styles.section}>STATS</Text>
          {(['hp', 'attack', 'defense', 'speed'] as const).map((k) => (
            <View key={k} style={styles.statRow}>
              <Text style={styles.statLabel}>{k.toUpperCase()}</Text>
              <View style={{ flex: 1 }}>
                <Bar value={stats[k]} max={120} color={C.G} />
              </View>
              <Text style={styles.statVal}>{stats[k]}</Text>
            </View>
          ))}

          <Text style={styles.section}>5-CARD LOADOUT</Text>
          <View style={styles.loadout}>
            {selectedPet.loadout.map((cid, idx) => {
              const card = CARDS[cid];
              return (
                <View key={idx} style={[styles.miniCard, { borderColor: RARITY_COLOR[card.rarity] }]}>
                  <Text style={{ fontSize: 20 }}>{card.emoji}</Text>
                  <Text style={styles.miniName}>{card.name}</Text>
                  <Text style={[styles.miniAp, { color: RARITY_COLOR[card.rarity] }]}>{card.apCost} AP</Text>
                </View>
              );
            })}
          </View>

          <View style={{ marginTop: 20 }}>
            <Btn label="⚔️ Take into Battle" onPress={() => go('battle')} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.BG },
  topBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: C.WHITE, borderBottomWidth: 1, borderBottomColor: '#e5e7eb',
  },
  back: { color: C.G, fontWeight: '800', fontSize: 16, width: 60 },
  title: { fontSize: 18, fontWeight: '900', color: C.TX },
  body: { flex: 1, flexDirection: 'row' },
  list: { width: 260, padding: 14, borderRightWidth: 1, borderRightColor: '#e5e7eb' },
  petRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: C.WHITE, borderRadius: 14, padding: 12, borderWidth: 1, borderColor: '#e5e7eb',
  },
  petName: { fontWeight: '800', fontSize: 15, color: C.TX },
  petType: { fontSize: 12, color: C.SM, textTransform: 'capitalize' },
  activeTag: { fontSize: 11, fontWeight: '800', color: C.G },
  detail: { flex: 1, padding: 24 },
  detailHero: { fontSize: 80, textAlign: 'center' },
  detailName: { fontSize: 26, fontWeight: '900', color: C.TX, textAlign: 'center' },
  detailType: { fontSize: 14, color: C.SM, textAlign: 'center', textTransform: 'capitalize', marginBottom: 8 },
  section: { fontSize: 12, fontWeight: '800', color: C.G, letterSpacing: 1, marginTop: 20, marginBottom: 10 },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  statLabel: { width: 54, fontSize: 11, fontWeight: '700', color: C.SM },
  statVal: { width: 32, textAlign: 'right', fontWeight: '800', color: C.TX },
  loadout: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  miniCard: {
    width: 90, backgroundColor: C.WHITE, borderRadius: 10, borderWidth: 2,
    padding: 8, alignItems: 'center',
  },
  miniName: { fontSize: 11, fontWeight: '700', color: C.TX, textAlign: 'center', marginTop: 2 },
  miniAp: { fontSize: 11, fontWeight: '800', marginTop: 2 },
});
