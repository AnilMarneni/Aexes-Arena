// Game configurations and helpers for Snake/Collectible mechanics

export const GRID_LIMIT = 12
export const TARGET_SHARDS = 6
export const COMBO_TIMEOUT_MS = 6000

export const SHARD_TYPES = {
  plasma: {
    type: 'plasma',
    name: 'Plasma Orb',
    points: 10,
    color: '#00f7ff',
    glow: 'rgba(0, 247, 255, 0.7)',
    weight: 0.60,
    symbol: '●'
  },
  overdrive: {
    type: 'overdrive',
    name: 'Overdrive Cell',
    points: 25,
    color: '#ffd000',
    glow: 'rgba(255, 208, 0, 0.85)',
    weight: 0.28,
    symbol: '◆'
  },
  quantum: {
    type: 'quantum',
    name: 'Quantum Core',
    points: 50,
    color: '#ff3b30',
    glow: 'rgba(255, 59, 48, 0.95)',
    weight: 0.12,
    symbol: '★'
  }
}

// Random coordinate generator inside bounds [-11, 11]
export function getRandomCoord(limit = GRID_LIMIT - 1) {
  return Math.floor(Math.random() * (limit * 2 + 1)) - limit
}

export function pickShardType() {
  const rand = Math.random()
  if (rand < SHARD_TYPES.plasma.weight) return SHARD_TYPES.plasma
  if (rand < SHARD_TYPES.plasma.weight + SHARD_TYPES.overdrive.weight) return SHARD_TYPES.overdrive
  return SHARD_TYPES.quantum
}

// Generate initial or replenishing shard list
export function generateShards(currentShards = [], occupiedCoords = [], count = TARGET_SHARDS) {
  const shards = [...currentShards]
  const occupied = new Set(
    [
      ...currentShards.map(s => `${s.x},${s.y}`),
      ...occupiedCoords.map(p => `${p.x},${p.y}`)
    ]
  )

  let attempts = 0
  while (shards.length < count && attempts < 100) {
    attempts++
    const x = getRandomCoord()
    const y = getRandomCoord()
    const key = `${x},${y}`

    if (!occupied.has(key)) {
      occupied.add(key)
      const shardConfig = pickShardType()
      shards.push({
        id: `shard-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        x,
        y,
        ...shardConfig,
        spawnTime: Date.now()
      })
    }
  }

  return shards
}

// Distance helper for HUD radar
export function getDistance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1)
}

// Nearest shard locator
export function findNearestShard(playerX, playerY, shards) {
  if (!shards || shards.length === 0) return null
  let nearest = null
  let minDistance = Infinity

  for (const shard of shards) {
    const dist = getDistance(playerX, playerY, shard.x, shard.y)
    if (dist < minDistance) {
      minDistance = dist
      nearest = { shard, distance: Math.round(dist * 10) / 10 }
    }
  }

  return nearest
}
