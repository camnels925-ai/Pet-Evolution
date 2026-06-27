import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { GameProvider, useGame } from './src/state/GameContext';
import OnboardingScreen from './src/screens/OnboardingScreen';
import MainMenuScreen from './src/screens/MainMenuScreen';
import PetSelectScreen from './src/screens/PetSelectScreen';
import BattleScreen from './src/screens/BattleScreen';
import ExploreScreen from './src/screens/ExploreScreen';
import CraftingScreen from './src/screens/CraftingScreen';
import PortalRewardScreen from './src/screens/PortalRewardScreen';

function Router() {
  const { screen } = useGame();
  switch (screen) {
    case 'onboarding':
      return <OnboardingScreen />;
    case 'menu':
      return <MainMenuScreen />;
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
});
