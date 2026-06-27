import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { generateMaze, Maze } from '../engine/maze';
import { useGame } from '../state/GameContext';
import { C } from '../theme';

const W = 6;
const H = 6;
const TILE = 54; // base tile size in the iso projection

const CONTENT_EMOJI: Record<string, string> = {
  enemy: '👾',
  egg: '🥚',
  garden: '🌷',
  portal: '🚪',
  empty: '',
};

export default function ExploreScreen() {
  const { selectedPet, go } = useGame();
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e6));
  const maze: Maze = useMemo(() => generateMaze(W, H, seed), [seed]);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [msg, setMsg] = useState('Tap an adjacent tile to move. Find the 🚪 portal!');
  const [found, setFound] = useState<Set<string>>(new Set());

  function canMove(fromX: number, fromY: number, toX: number, toY: number): boolean {
    const c = maze.cells[fromY][fromX];
    if (toX === fromX && toY === fromY - 1) return !c.walls.top;
    if (toX === fromX + 1 && toY === fromY) return !c.walls.right;
    if (toX === fromX && toY === fromY + 1) return !c.walls.bottom;
    if (toX === fromX - 1 && toY === fromY) return !c.walls.left;
    return false;
  }

  function move(toX: number, toY: number) {
    if (toX < 0 || toY < 0 || toX >= W || toY >= H) return;
    if (!canMove(pos.x, pos.y, toX, toY)) {
      setMsg('🧱 A wall blocks that way.');
      return;
    }
    setPos({ x: toX, y: toY });
    const cell = maze.cells[toY][toX];
    const key = `${toX},${toY}`;
    if (found.has(key)) return;

    switch (cell.content) {
      case 'enemy':
        setMsg('👾 Ambush! A wild enemy appears — entering battle...');
        setTimeout(() => go('battle'), 700);
        break;
      case 'egg':
        setMsg('🥚 You found a hidden egg! (+ ingredient pack)');
        setFound((f) => new Set(f).add(key));
        break;
      case 'garden':
        setMsg('🌷 The secret garden! Rare pets gather here.');
        setFound((f) => new Set(f).add(key));
        break;
      case 'portal':
        setMsg('🚪 You reached the portal!');
        setTimeout(() => go('portal'), 700);
        break;
      default:
        setMsg('');
    }
  }

  // Isometric projection: place tiles in a diamond grid.
  const originX = 60 + (H * TILE) / 2;
  const originY = 90;
  function iso(x: number, y: number) {
    return {
      left: originX + (x - y) * (TILE / 2),
      top: originY + (x + y) * (TILE / 4),
    };
  }

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <Text style={styles.exit} onPress={() => go('menu')}>‹ Hub</Text>
        <Text style={styles.title}>Explore · Forest Maze</Text>
        <Pressable onPress={() => { setSeed(Math.floor(Math.random() * 1e6)); setPos({ x: 0, y: 0 }); setFound(new Set()); }}>
          <Text style={styles.reseed}>↻ New Maze</Text>
        </Pressable>
      </View>

      <View style={styles.board}>
        {maze.cells.flat().map((cell) => {
          const p = iso(cell.x, cell.y);
          const isHere = pos.x === cell.x && pos.y === cell.y;
          const reachable = canMove(pos.x, pos.y, cell.x, cell.y);
          const key = `${cell.x},${cell.y}`;
          const showContent = cell.content !== 'empty' && !found.has(key);
          return (
            <Pressable
              key={key}
              onPress={() => move(cell.x, cell.y)}
              style={[
                styles.tile,
                { left: p.left, top: p.top },
                reachable && styles.tileReachable,
                isHere && styles.tileHere,
              ]}
            >
              {isHere ? (
                <Text style={styles.petGlyph}>{selectedPet.emoji}</Text>
              ) : showContent ? (
                <Text style={styles.contentGlyph}>{CONTENT_EMOJI[cell.content]}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      <View style={styles.hud}>
        <Text style={styles.msg}>{msg}</Text>
        <View style={styles.dpad}>
          <View style={styles.dpadRow}>
            <DBtn label="▲" onPress={() => move(pos.x, pos.y - 1)} />
          </View>
          <View style={styles.dpadRow}>
            <DBtn label="◀" onPress={() => move(pos.x - 1, pos.y)} />
            <DBtn label="▶" onPress={() => move(pos.x + 1, pos.y)} />
          </View>
          <View style={styles.dpadRow}>
            <DBtn label="▼" onPress={() => move(pos.x, pos.y + 1)} />
          </View>
        </View>
      </View>
    </View>
  );
}

function DBtn({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.dbtn} onPress={onPress}>
      <Text style={styles.dbtnText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0e3b2a' },
  top: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 14,
  },
  exit: { color: C.WHITE, fontWeight: '800', fontSize: 15 },
  title: { color: '#a7f3d0', fontWeight: '800', fontSize: 15 },
  reseed: { color: '#fcd34d', fontWeight: '800', fontSize: 14 },
  board: { flex: 1 },
  tile: {
    position: 'absolute', width: TILE, height: TILE,
    backgroundColor: 'rgba(167,243,208,0.12)',
    borderWidth: 1, borderColor: 'rgba(167,243,208,0.3)',
    borderRadius: 6, alignItems: 'center', justifyContent: 'center',
    transform: [{ rotateX: '55deg' }, { rotateZ: '45deg' }],
  },
  tileReachable: { backgroundColor: 'rgba(252,211,77,0.25)', borderColor: '#fcd34d' },
  tileHere: { backgroundColor: 'rgba(21,94,58,0.6)', borderColor: C.WHITE },
  petGlyph: { fontSize: 26, transform: [{ rotateZ: '-45deg' }, { rotateX: '-55deg' }] },
  contentGlyph: { fontSize: 22, transform: [{ rotateZ: '-45deg' }, { rotateX: '-55deg' }] },
  hud: { padding: 16, alignItems: 'center' },
  msg: { color: C.WHITE, fontSize: 14, fontWeight: '600', marginBottom: 12, minHeight: 20, textAlign: 'center' },
  dpad: { alignItems: 'center', gap: 6 },
  dpadRow: { flexDirection: 'row', gap: 6 },
  dbtn: {
    width: 52, height: 44, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  dbtnText: { color: C.WHITE, fontSize: 20, fontWeight: '900' },
});
