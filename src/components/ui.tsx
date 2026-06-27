import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { C, radius } from '../theme';

export function Btn({
  label,
  onPress,
  color = C.G,
  disabled,
}: {
  label: string;
  onPress: () => void;
  color?: string;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: disabled ? C.SM : color, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

export function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.max(0, Math.min(1, value / max));
  return (
    <View style={styles.barTrack}>
      <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
    alignItems: 'center',
  },
  btnText: { color: C.WHITE, fontWeight: '800', fontSize: 15 },
  barTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: radius.pill },
  card: {
    backgroundColor: C.WHITE,
    borderRadius: radius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
});
