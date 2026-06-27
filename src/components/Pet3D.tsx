import React, { Suspense } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Lazy-load the GL stage in its own chunk. If three/expo-gl fails to load or
// render on a device, the ErrorBoundary swaps in the 2D emoji so the app keeps
// working — the prototype stays testable no matter what.
const PetStage = React.lazy(() => import('./PetStage'));

class GLBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    /* swallow — fallback already shown */
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function Pet3D({
  id,
  type,
  emoji,
  height = 220,
}: {
  id: string;
  type: 'land' | 'flying';
  emoji: string;
  height?: number;
}) {
  const fallback = (
    <View style={styles.fallback}>
      <Text style={styles.emoji}>{emoji}</Text>
    </View>
  );
  return (
    <View style={[styles.stage, { height }]}>
      <GLBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <PetStage id={id} type={type} />
        </Suspense>
      </GLBoundary>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#0b3d24',
  },
  fallback: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0b3d24' },
  emoji: { fontSize: 96 },
});
