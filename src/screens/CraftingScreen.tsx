import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RECIPES } from '../data/recipes';
import { useGame } from '../state/GameContext';
import { C } from '../theme';

const CAT_COLOR: Record<string, string> = { armor: C.TL, food: C.G, ap: C.AM };

export default function CraftingScreen() {
  const { go, player, setPlayer } = useGame();
  const [toast, setToast] = useState('');

  function canCraft(recipe: (typeof RECIPES)[number]) {
    return recipe.ingredients.every((ing) => (player.ingredients[ing.item] ?? 0) >= ing.qty);
  }

  function craft(recipe: (typeof RECIPES)[number]) {
    if (!canCraft(recipe)) {
      setToast('Not enough ingredients.');
      return;
    }
    setPlayer((p) => {
      const next = { ...p.ingredients };
      recipe.ingredients.forEach((ing) => {
        next[ing.item] = (next[ing.item] ?? 0) - ing.qty;
      });
      return { ...p, ingredients: next };
    });
    setToast(`✅ Crafted ${recipe.name}!`);
  }

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <Text style={styles.back} onPress={() => go('menu')}>‹ Back</Text>
        <Text style={styles.title}>🔨 Crafting</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.inventory}>
        <Text style={styles.invLabel}>INGREDIENTS</Text>
        <View style={styles.invRow}>
          {Object.entries(player.ingredients).map(([item, qty]) => (
            <View key={item} style={styles.invChip}>
              <Text style={styles.invName}>{item}</Text>
              <Text style={styles.invQty}>×{qty}</Text>
            </View>
          ))}
        </View>
      </View>

      {toast ? <Text style={styles.toast}>{toast}</Text> : null}

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {RECIPES.map((recipe) => {
          const ok = canCraft(recipe);
          return (
            <View key={recipe.id} style={[styles.recipe, { borderLeftColor: CAT_COLOR[recipe.category] }]}>
              <Text style={styles.recipeEmoji}>{recipe.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.recipeName}>{recipe.name}</Text>
                <Text style={styles.recipeDesc}>{recipe.description}</Text>
                <View style={styles.ingRow}>
                  {recipe.ingredients.map((ing) => {
                    const have = (player.ingredients[ing.item] ?? 0) >= ing.qty;
                    return (
                      <Text key={ing.item} style={[styles.ing, !have && styles.ingMissing]}>
                        {ing.item} ×{ing.qty}
                      </Text>
                    );
                  })}
                </View>
              </View>
              <Pressable
                style={[styles.craftBtn, { backgroundColor: ok ? CAT_COLOR[recipe.category] : C.SM }]}
                onPress={() => craft(recipe)}
              >
                <Text style={styles.craftBtnText}>Craft</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.BG },
  top: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: C.WHITE, borderBottomWidth: 1, borderBottomColor: '#e5e7eb',
  },
  back: { color: C.G, fontWeight: '800', fontSize: 16, width: 50 },
  title: { fontSize: 18, fontWeight: '900', color: C.TX },
  inventory: { padding: 16, backgroundColor: '#f0fdf4' },
  invLabel: { fontSize: 11, fontWeight: '800', color: C.G, letterSpacing: 1, marginBottom: 8 },
  invRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  invChip: {
    flexDirection: 'row', gap: 4, backgroundColor: C.WHITE, borderRadius: 999,
    paddingVertical: 5, paddingHorizontal: 12, borderWidth: 1, borderColor: '#d1fae5',
  },
  invName: { fontSize: 13, color: C.TX, fontWeight: '600' },
  invQty: { fontSize: 13, color: C.G, fontWeight: '800' },
  toast: { textAlign: 'center', color: C.G, fontWeight: '800', paddingVertical: 8 },
  recipe: {
    flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.WHITE,
    borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#e5e7eb', borderLeftWidth: 4,
  },
  recipeEmoji: { fontSize: 38 },
  recipeName: { fontSize: 16, fontWeight: '900', color: C.TX },
  recipeDesc: { fontSize: 12, color: C.SM, marginTop: 2 },
  ingRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 },
  ing: { fontSize: 12, color: C.TX, backgroundColor: '#f3f4f6', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  ingMissing: { color: C.RM, backgroundColor: C.RML },
  craftBtn: { borderRadius: 999, paddingVertical: 10, paddingHorizontal: 18 },
  craftBtnText: { color: C.WHITE, fontWeight: '800', fontSize: 14 },
});
