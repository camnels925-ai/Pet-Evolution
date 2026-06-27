import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Btn } from '../components/ui';
import { useGame } from '../state/GameContext';
import { C } from '../theme';

const SLIDES = [
  {
    emoji: '🐾',
    title: 'Welcome to Pet Evolution',
    body: 'Collect realistic animal pets, battle through 100+ levels, and explore mazes full of secrets.',
  },
  {
    emoji: '🃏',
    title: 'Battle with Cards',
    body: 'Each pet equips 5 cards. On your turn, TAP a card to play it. Cards cost Action Points (AP) — spend them wisely.',
  },
  {
    emoji: '⚡',
    title: 'Action Points',
    body: 'You get 4 AP per turn. A cheap Scratch costs 1; a Legendary Meteor costs 4. End your turn when you run out.',
  },
  {
    emoji: '🗺️',
    title: 'Explore & Craft',
    body: 'Tap tiles to move through mazes, find eggs and gardens, and craft armor and food between fights.',
  },
  {
    emoji: '🚪',
    title: 'Reach the Portal',
    body: 'Beat the enemies, the mini-boss, then the boss to unlock the portal and upgrade your pet. Ready?',
  },
];

export default function OnboardingScreen() {
  const { go, setPlayer } = useGame();
  const [i, setI] = useState(0);
  const slide = SLIDES[i];
  const last = i === SLIDES.length - 1;

  function next() {
    if (last) {
      setPlayer((p) => ({ ...p, completedTutorial: true }));
      go('menu');
    } else {
      setI(i + 1);
    }
  }

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <Text style={styles.emoji}>{slide.emoji}</Text>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.body}>{slide.body}</Text>

        <View style={styles.dots}>
          {SLIDES.map((_, d) => (
            <View key={d} style={[styles.dot, d === i && styles.dotActive]} />
          ))}
        </View>

        <View style={styles.row}>
          {!last && (
            <Text style={styles.skip} onPress={() => { setPlayer((p) => ({ ...p, completedTutorial: true })); go('menu'); }}>
              Skip
            </Text>
          )}
          <View style={{ flex: 1 }} />
          <Btn label={last ? "Let's Go" : 'Next'} onPress={next} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#052e16',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: C.WHITE,
    borderRadius: 20,
    padding: 32,
    maxWidth: 520,
    width: '100%',
    alignItems: 'center',
  },
  emoji: { fontSize: 72, marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '900', color: C.G, textAlign: 'center', marginBottom: 10 },
  body: { fontSize: 16, color: C.TX, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', gap: 8, marginVertical: 24 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#d1d5db' },
  dotActive: { backgroundColor: C.G, width: 22 },
  row: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  skip: { color: C.SM, fontWeight: '700', fontSize: 15, padding: 8 },
});
