// ─────────────────────────────────────────────────────────────────────────────
// Maze generator for Explore Mode — recursive backtracker on a seeded RNG so
// levels are reproducible for testing (matches the GDD's seed-based plan).
// ─────────────────────────────────────────────────────────────────────────────

export interface Cell {
  x: number;
  y: number;
  walls: { top: boolean; right: boolean; bottom: boolean; left: boolean };
  visited: boolean;
  content: 'empty' | 'enemy' | 'egg' | 'garden' | 'portal';
}

export interface Maze {
  width: number;
  height: number;
  cells: Cell[][];
  start: { x: number; y: number };
}

/** Mulberry32 — tiny deterministic PRNG. Same seed → same maze. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateMaze(width: number, height: number, seed: number): Maze {
  const rand = rng(seed);
  const cells: Cell[][] = [];
  for (let y = 0; y < height; y++) {
    cells[y] = [];
    for (let x = 0; x < width; x++) {
      cells[y][x] = {
        x,
        y,
        walls: { top: true, right: true, bottom: true, left: true },
        visited: false,
        content: 'empty',
      };
    }
  }

  const stack: Cell[] = [];
  let current = cells[0][0];
  current.visited = true;
  let visitedCount = 1;
  const total = width * height;

  while (visitedCount < total) {
    const next = pickUnvisitedNeighbour(current, cells, width, height, rand);
    if (next) {
      removeWall(current, next);
      next.visited = true;
      visitedCount++;
      stack.push(current);
      current = next;
    } else if (stack.length > 0) {
      current = stack.pop()!;
    } else {
      break;
    }
  }

  scatterContent(cells, width, height, rand);
  return { width, height, cells, start: { x: 0, y: 0 } };
}

function pickUnvisitedNeighbour(
  c: Cell,
  cells: Cell[][],
  w: number,
  h: number,
  rand: () => number
): Cell | null {
  const opts: Cell[] = [];
  if (c.y > 0 && !cells[c.y - 1][c.x].visited) opts.push(cells[c.y - 1][c.x]);
  if (c.x < w - 1 && !cells[c.y][c.x + 1].visited) opts.push(cells[c.y][c.x + 1]);
  if (c.y < h - 1 && !cells[c.y + 1][c.x].visited) opts.push(cells[c.y + 1][c.x]);
  if (c.x > 0 && !cells[c.y][c.x - 1].visited) opts.push(cells[c.y][c.x - 1]);
  if (opts.length === 0) return null;
  return opts[Math.floor(rand() * opts.length)];
}

function removeWall(a: Cell, b: Cell): void {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dx === 1) {
    a.walls.right = false;
    b.walls.left = false;
  } else if (dx === -1) {
    a.walls.left = false;
    b.walls.right = false;
  } else if (dy === 1) {
    a.walls.bottom = false;
    b.walls.top = false;
  } else if (dy === -1) {
    a.walls.top = false;
    b.walls.bottom = false;
  }
}

function scatterContent(cells: Cell[][], w: number, h: number, rand: () => number): void {
  // Portal goes in the far corner; garden near it. Then sprinkle enemies/eggs.
  cells[h - 1][w - 1].content = 'portal';
  cells[h - 1][w - 2].content = 'garden';
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = cells[y][x];
      if (c.content !== 'empty') continue;
      if (x === 0 && y === 0) continue;
      const r = rand();
      if (r < 0.18) c.content = 'enemy';
      else if (r < 0.24) c.content = 'egg';
    }
  }
}
