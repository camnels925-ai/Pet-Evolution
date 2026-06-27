import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, View } from 'react-native';
import { GameProvider, useGame } from './src/state/GameContext';
import OnboardingScreen from './src/screens/OnboardingScreen';
import MainMenuScreen from './src/screens/MainMenuScreen';
import LevelMapScreen from './src/screens/LevelMapScreen';
import PetSelectScreen from './src/screens/PetSelectScreen';
import BattleScreen from './src/screens/BattleScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import CraftingScreen from './src/screens/CraftingScreen';
import PortalRewardScreen from './src/screens/PortalRewardScreen';

function Router() {
  const { screen, ready } = useGame();
  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#a7f3d0" size="large" />
      </View>
    );
  }
  switch (screen) {
    case 'onboarding':
      return <OnboardingScreen />;
    case 'menu':
      return <MainMenuScreen />;
    case 'levelMap':
      return <LevelMapScreen />;
    case 'petSelect':
      return <PetSelectScreen />;
    case 'battle':
      return <BattleScreen />;
    case 'explore':
      return <ExploreScreen />;
    case 'crafting':
      return <CraftingScreen />;
    case 'portal':
      return <PortalRewardScreen />;
    default:
      return <MainMenuScreen />;
  }
}

export default function App() {
  return (
    <GameProvider>
      <SafeAreaView style={styles.root}>
        <StatusBar style="light" />
        <Router />
      </SafeAreaView>
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#052e16' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#052e16' },
});
