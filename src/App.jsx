import { useCallback, useEffect, useMemo, useState } from 'react'
import { BrowserProvider, Contract, JsonRpcProvider } from 'ethers'
import { arenaAbi } from './abi/arenaAbi'
import { sounds } from './utils/audio'
import {
  COMBO_TIMEOUT_MS,
  GRID_LIMIT,
  TARGET_SHARDS,
  findNearestShard,
  generateShards
} from './utils/gameConfig'
import shardPlasmaImg from './assets/shard_plasma.jpg'
import shardOverdriveImg from './assets/shard_overdrive.jpg'
import shardQuantumImg from './assets/shard_quantum.jpg'
import shipPilotImg from './assets/ship_pilot.jpg'
import crownLeaderImg from './assets/crown_leader.jpg'
import gridCoreImg from './assets/grid_core.jpg'
import './App.css'

const SHARD_IMAGES = {
  plasma: shardPlasmaImg,
  overdrive: shardOverdriveImg,
  quantum: shardQuantumImg
}

const address = import.meta.env.VITE_ARENA_ADDRESS
const rpcUrl = import.meta.env.VITE_MONAD_RPC || 'https://testnet-rpc.monad.xyz'
const deploymentBlock = Number(import.meta.env.VITE_DEPLOYMENT_BLOCK || 0)
const explorer = 'https://testnet.monadexplorer.com'

const short = (value) => (value ? `${value.slice(0, 6)}…${value.slice(-4)}` : '')
const color = (value) => `hsl(${parseInt(value.slice(2, 8), 16) % 360} 90% 62%)`

export default function App() {
  const [account, setAccount] = useState('')
  const [players, setPlayers] = useState({})
  const [status, setStatus] = useState('INSERT COIN // CONNECT WALLET TO ENTER.')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [lastTx, setLastTx] = useState('')

  // Collectibles & Snake State
  const [shards, setShards] = useState(() => generateShards([], [], TARGET_SHARDS))
  const [playerScores, setPlayerScores] = useState(() => {
    try {
      const saved = localStorage.getItem('arena_player_scores')
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })
  const [trails, setTrails] = useState({})
  const [floatingTexts, setFloatingTexts] = useState([])
  const [combo, setCombo] = useState({ count: 0, lastTime: 0 })
  const [sfxMuted, setSfxMuted] = useState(() => sounds.isSfxMuted())
  const [bgmMuted, setBgmMuted] = useState(() => sounds.isBgmMuted())

  const readProvider = useMemo(() => new JsonRpcProvider(rpcUrl), [])
  const readContract = useMemo(() => (address ? new Contract(address, arenaAbi, readProvider) : null), [readProvider])

  // Autostart BGM on first user interaction (browser audio policy)
  useEffect(() => {
    const unlockAudio = () => {
      sounds.init()
      if (!sounds.isBgmMuted()) {
        sounds.startBgm()
      }
    }
    window.addEventListener('click', unlockAudio, { once: true })
    window.addEventListener('keydown', unlockAudio, { once: true })
    return () => {
      window.removeEventListener('click', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])

  // Persist scores
  useEffect(() => {
    try {
      localStorage.setItem('arena_player_scores', JSON.stringify(playerScores))
    } catch (e) {
      console.warn('LocalStorage error', e)
    }
  }, [playerScores])

  // Floating text popup
  const addFloatingText = useCallback((x, y, text, textColor = '#00ff66') => {
    const id = `float-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setFloatingTexts((prev) => [...prev, { id, x, y, text, color: textColor }])
    setTimeout(() => {
      setFloatingTexts((prev) => prev.filter((item) => item.id !== id))
    }, 1200)
  }, [])

  // Shard pickup check
  const checkCollectiblePickup = useCallback(
    (wallet, x, y) => {
      const walletKey = wallet.toLowerCase()
      setShards((currentShards) => {
        const hitIndex = currentShards.findIndex((s) => s.x === x && s.y === y)
        if (hitIndex === -1) return currentShards

        const hitShard = currentShards[hitIndex]
        const remainingShards = currentShards.filter((_, idx) => idx !== hitIndex)

        // Combo computation
        const now = Date.now()
        let nextCombo = 1
        setCombo((prevCombo) => {
          if (now - prevCombo.lastTime <= COMBO_TIMEOUT_MS) {
            nextCombo = prevCombo.count + 1
          }
          if (nextCombo >= 3) {
            sounds.playComboFanfare()
          } else {
            sounds.playPickup(hitShard.type, nextCombo)
          }
          return { count: nextCombo, lastTime: now }
        })

        const comboMultiplier = 1 + (nextCombo - 1) * 0.5
        const earnedPoints = Math.round(hitShard.points * comboMultiplier)

        // Floating retro hit popup
        const comboText = nextCombo > 1 ? ` (x${nextCombo} COMBO!)` : ''
        addFloatingText(x, y, `+${earnedPoints} ${hitShard.name}${comboText}`, hitShard.color)

        // Update player score
        setPlayerScores((prev) => {
          const currentStats = prev[walletKey] || { score: 0, shardsCount: 0 }
          return {
            ...prev,
            [walletKey]: {
              score: currentStats.score + earnedPoints,
              shardsCount: currentStats.shardsCount + 1,
              level: Math.floor((currentStats.score + earnedPoints) / 50) + 1
            }
          }
        })

        return generateShards(remainingShards, Object.values(players), TARGET_SHARDS)
      })
    },
    [addFloatingText, players]
  )

  // Position & snake trail update
  const setPlayer = useCallback(
    (wallet, x, y) => {
      const walletKey = wallet.toLowerCase()
      const numX = Number(x)
      const numY = Number(y)

      setPlayers((current) => {
        const prev = current[walletKey]
        if (prev && (prev.x !== numX || prev.y !== numY)) {
          const score = playerScores[walletKey]?.score || 0
          const maxTail = Math.min(8, 2 + Math.floor(score / 30))

          setTrails((prevTrails) => {
            const currentTrail = prevTrails[walletKey] || []
            const updatedTrail = [
              { x: prev.x, y: prev.y, id: `trail-${Date.now()}-${Math.random()}` },
              ...currentTrail
            ].slice(0, maxTail)
            return { ...prevTrails, [walletKey]: updatedTrail }
          })
        }
        return { ...current, [walletKey]: { wallet, x: numX, y: numY } }
      })

      checkCollectiblePickup(wallet, numX, numY)
    },
    [checkCollectiblePickup, playerScores]
  )

  // Poll for player movement from on-chain event logs
  const refreshPlayers = useCallback(async () => {
    if (!readContract) return
    try {
      const latest = await readProvider.getBlockNumber()
      const logs = await readContract.queryFilter(
        readContract.filters.Moved(),
        deploymentBlock || Math.max(0, latest - 30000),
        latest
      )
      logs.forEach((log) => setPlayer(log.args.player, log.args.x, log.args.y))
    } catch (cause) {
      console.warn('Unable to read arena history', cause)
    }
  }, [readContract, readProvider, setPlayer])

  useEffect(() => {
    refreshPlayers()
    const timer = setInterval(refreshPlayers, 3000)
    return () => clearInterval(timer)
  }, [refreshPlayers])

  // Combo timer check
  useEffect(() => {
    const comboInterval = setInterval(() => {
      setCombo((c) => {
        if (c.count > 0 && Date.now() - c.lastTime > COMBO_TIMEOUT_MS) {
          return { count: 0, lastTime: 0 }
        }
        return c
      })
    }, 1000)
    return () => clearInterval(comboInterval)
  }, [])

  async function ensureMonad() {
    const chain = await window.ethereum.request({ method: 'eth_chainId' })
    if (parseInt(chain, 16) === 10143) return
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x279f' }]
      })
    } catch (cause) {
      if (cause.code !== 4902) throw cause
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [
          {
            chainId: '0x279f',
            chainName: 'Monad Testnet',
            nativeCurrency: { name: 'MON', symbol: 'MON', decimals: 18 },
            rpcUrls: [rpcUrl],
            blockExplorerUrls: [explorer]
          }
        ]
      })
    }
  }

  async function connect() {
    setError('')
    if (!window.ethereum) {
      return setError('NO HARDWARE DETECTED. PLEASE INSTALL METAMASK.')
    }
    try {
      await ensureMonad()
      const provider = new BrowserProvider(window.ethereum)
      const wallet = await (await provider.getSigner()).getAddress()
      setAccount(wallet)
      const contract = new Contract(address, arenaAbi, provider)
      if (await contract.joined(wallet)) {
        setPlayer(wallet, await contract.x(wallet), await contract.y(wallet))
      }
      setStatus(`ONLINE // PILOT ${short(wallet)} SYNCHRONIZED.`)
      sounds.playJoin()
    } catch (cause) {
      setError(cause.shortMessage || cause.message || 'CONNECTION REJECTED.')
    }
  }

  const transact = useCallback(
    async (method, args = []) => {
      if (!account || pending) return
      setError('')
      setPending(true)
      sounds.playMove()

      try {
        await ensureMonad()
        const provider = new BrowserProvider(window.ethereum)
        const contract = new Contract(address, arenaAbi, await provider.getSigner())
        setStatus('CONFIRM TRANSMISSION IN WALLET…')
        const tx = await contract[method](...args)
        setLastTx(tx.hash)
        setStatus('BROADCASTING TO MONAD LEDGER…')
        await tx.wait()

        const newX = Number(await contract.x(account))
        const newY = Number(await contract.y(account))
        setPlayer(account, newX, newY)
        await refreshPlayers()
        setStatus(method === 'join' ? 'PILOT ACTIVE ON GRID.' : 'MOVE VERIFIED ON-CHAIN.')
      } catch (cause) {
        setError(cause.shortMessage || cause.reason || 'TRANSACTION ABORTED.')
        setStatus('SYSTEM READY.')
      } finally {
        setPending(false)
      }
    },
    [account, pending, refreshPlayers, setPlayer]
  )

  // Keyboard navigation
  useEffect(() => {
    const moves = {
      ArrowUp: [0, 1],
      w: [0, 1],
      W: [0, 1],
      ArrowDown: [0, -1],
      s: [0, -1],
      S: [0, -1],
      ArrowLeft: [-1, 0],
      a: [-1, 0],
      A: [-1, 0],
      ArrowRight: [1, 0],
      d: [1, 0],
      D: [1, 0]
    }
    const handle = (event) => {
      const move = moves[event.key]
      if (move && account && !pending) {
        event.preventDefault()
        transact('move', move)
      }
    }
    addEventListener('keydown', handle)
    return () => removeEventListener('keydown', handle)
  }, [account, pending, transact])

  const myWalletKey = account?.toLowerCase()
  const inArena = Boolean(players[myWalletKey])
  const myPlayer = players[myWalletKey]
  const myStats = playerScores[myWalletKey] || { score: 0, shardsCount: 0, level: 1 }

  const nearestTarget = useMemo(() => {
    if (!myPlayer) return null
    return findNearestShard(myPlayer.x, myPlayer.y, shards)
  }, [myPlayer, shards])

  const leaderboard = useMemo(() => {
    const allPilots = Object.keys(players)
    return allPilots
      .map((wallet) => {
        const stats = playerScores[wallet.toLowerCase()] || { score: 0, shardsCount: 0 }
        return { wallet, score: stats.score, shardsCount: stats.shardsCount }
      })
      .sort((a, b) => b.score - a.score)
  }, [players, playerScores])

  const leaderWallet = leaderboard[0]?.score > 0 ? leaderboard[0].wallet.toLowerCase() : null

  return (
    <main className="crt-screen-container">
      {/* CRT Scanline & Color Shadow Mask Filter */}
      <div className="crt-overlay" />

      {/* Main Hardware Chassis Header */}
      <header className="hardware-header">
        <div className="header-inner">
          <div className="brand-title">
            <div className="system-tag">
              <span
                className={`led-diode ${pending ? 'pending' : error ? 'error' : ''}`}
              />
              MONAD TESTNET · VIPER PROTOCOL · SECTOR 01
            </div>
            <h1 className="arcade-logo">
              AEXES // <span>ARENA</span>
            </h1>
            <span className="system-desc">
              ON-CHAIN MULTIPLAYER CYBER VIPER & SHARD HARVESTER
            </span>
          </div>

          <div className="header-actions">
            <button
              className="retro-btn sfx-toggle"
              onClick={() => {
                const isBgmMuted = sounds.toggleBgm()
                setBgmMuted(isBgmMuted)
              }}
            >
              {bgmMuted ? '🔇 BGM OFF' : '🎵 BGM ON'}
            </button>

            <button
              className="retro-btn sfx-toggle"
              onClick={() => {
                const isSfxMuted = sounds.toggleSfx()
                setSfxMuted(isSfxMuted)
              }}
            >
              {sfxMuted ? '🔇 SFX OFF' : '🔊 SFX ON'}
            </button>

            {account ? (
              <div className="pilot-tag">
                <small>PILOT ID</small>
                {short(account)}
              </div>
            ) : (
              <button className="retro-btn green-btn" onClick={connect}>
                INSERT COIN // CONNECT
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Recessed LCD Telemetry Rack */}
      <section className="telemetry-rack">
        <div className="lcd-module">
          <span className="lcd-label">SCORE // PTS</span>
          <div className="lcd-digits">
            {String(myStats.score).padStart(6, '0')}
          </div>
        </div>
        <div className="lcd-module amber-lcd">
          <span className="lcd-label">SHARDS HARVESTED</span>
          <div className="lcd-digits">
            {String(myStats.shardsCount).padStart(4, '0')}
          </div>
        </div>
        <div
          className={`lcd-module amber-lcd ${combo.count > 1 ? 'combo-active' : ''}`}
        >
          <span className="lcd-label">COMBO MULTIPLIER</span>
          <div className="lcd-digits">
            {combo.count > 1 ? `x${combo.count} BOOST` : '1.0x READY'}
          </div>
        </div>
        <div className="lcd-module">
          <span className="lcd-label">TAIL LENGTH</span>
          <div className="lcd-digits">
            {String(Math.min(8, 2 + Math.floor(myStats.score / 30))).padStart(
              2,
              '0'
            )}{' '}
            NODES
          </div>
        </div>
      </section>

      {/* Industrial Arcade Grid Viewport */}
      <section className="arcade-viewport">
        {/* Discrete Matrix Layer */}
        <div className="grid-canvas-layer" />

        {/* Outer Laser Hazard Perimeter */}
        <div className="grid-laser-fence" />

        {/* Tactical Quadrant Markings */}
        <div className="quadrant-label quadrant-nw">QUADRANT α [ SECTOR 01 ]</div>
        <div className="quadrant-label quadrant-ne">QUADRANT β [ POWER GRID ]</div>
        <div className="quadrant-label quadrant-sw">QUADRANT γ [ REACTOR CORE ]</div>
        <div className="quadrant-label quadrant-se">QUADRANT δ [ TELEMETRY ]</div>

        {/* Major Coordinate Axis Conduits */}
        <div className="axis-conduit-x" />
        <div className="axis-conduit-y" />

        {/* Metal Corner Blast Shields */}
        <div className="corner-bracket corner-tl" />
        <div className="corner-bracket corner-tr" />
        <div className="corner-bracket corner-bl" />
        <div className="corner-bracket corner-br" />

        <div className="viewport-header">
          <span>GRID RANGE: ±{GRID_LIMIT} COORD [25x25 MATRIX]</span>
          <span>CYCLE SPEED: 3.0s</span>
        </div>

        {/* Center Reactor Core Platform at (0, 0) */}
        <div className="reactor-core-wrap">
          <div className="reactor-core-platform" />
          <img
            src={gridCoreImg}
            alt="Reactor Core"
            className="reactor-core-img"
          />
        </div>

        {/* Shard Spawn Holographic Pedestals & Items */}
        {shards.map((shard) => (
          <div key={shard.id}>
            <div
              className="shard-pedestal"
              style={{
                left: `${50 + shard.x * 3.846}%`,
                top: `${50 - shard.y * 3.846}%`,
                color: shard.color
              }}
            />
            <div
              className="shard-item"
              style={{
                left: `${50 + shard.x * 3.846}%`,
                top: `${50 - shard.y * 3.846}%`
              }}
            >
              <img
                src={SHARD_IMAGES[shard.type]}
                alt={shard.name}
                className={`shard-img shard-img-${shard.type}`}
              />
              <span className="shard-badge" style={{ color: shard.color }}>
                +{shard.points}
              </span>
            </div>
          </div>
        ))}

        {/* Snake Trail Discrete Tiles */}
        {Object.entries(trails).map(([wallet, segments]) =>
          segments.map((seg, idx) => {
            const scale = Math.max(0.35, 1 - (idx + 1) * 0.12)
            return (
              <div
                key={seg.id}
                className="trail-tile-node"
                style={{
                  left: `${50 + seg.x * 3.846}%`,
                  top: `${50 - seg.y * 3.846}%`,
                  width: `${30 * scale}px`,
                  height: `${30 * scale}px`,
                  opacity: 0.85 * scale,
                  '--player-color': color(wallet)
                }}
              />
            )
          })
        )}

        {/* Player Active Tile Beacons & Avatars */}
        {Object.values(players).map((player) => {
          const isMe = account && player.wallet.toLowerCase() === myWalletKey
          const isLeader = leaderWallet === player.wallet.toLowerCase()
          return (
            <div key={player.wallet}>
              {/* Active illuminated grid tile under player */}
              <div
                className="player-tile-beacon"
                style={{
                  left: `${50 + player.x * 3.846}%`,
                  top: `${50 - player.y * 3.846}%`,
                  '--player-color': color(player.wallet)
                }}
              />
              <div
                className={`avatar-node ${isMe && pending ? 'is-pending' : ''}`}
                style={{
                  left: `${50 + player.x * 3.846}%`,
                  top: `${50 - player.y * 3.846}%`,
                  '--player-color': color(player.wallet)
                }}
                title={`${player.wallet}: (${player.x}, ${player.y})`}
              >
                {isLeader && (
                  <img
                    src={crownLeaderImg}
                    alt="Champion Crown"
                    className="leader-crown-img"
                  />
                )}
                <div className="avatar-chassis">
                  <img
                    src={shipPilotImg}
                    alt="Pilot Ship"
                    className="pilot-ship-img"
                  />
                </div>
                <span className="avatar-label">
                  {isMe ? 'YOU' : short(player.wallet)}
                </span>
              </div>
            </div>
          )
        })}

        {/* Floating Retro Hit Popups */}
        {floatingTexts.map((item) => (
          <div
            key={item.id}
            className="floating-text"
            style={{
              left: `${50 + item.x * 3.846}%`,
              top: `${50 - item.y * 3.846}%`,
              color: item.color
            }}
          >
            {item.text}
          </div>
        ))}

        <div className="viewport-footer">
          <span>PROTOCOL: ERC-VIPER-01</span>
          <span>CHAIN: MONAD TESTNET [0x279F]</span>
        </div>
      </section>

      {/* Industrial Lower Control Deck */}
      <section className="hardware-deck">
        {/* Module 1: Radar Telemetry */}
        <div className="panel-module">
          <div className="hazard-tape" />
          <div className="module-header">RADAR TELEMETRY</div>
          <div className="telemetry-logs">
            <div>
              <span
                className={`led-diode ${pending ? 'pending' : error ? 'error' : ''}`}
                style={{ marginRight: '6px' }}
              />
              {status}
            </div>

            {nearestTarget && (
              <div className="radar-target-box">
                <b>TARGET LOCK:</b>
                {nearestTarget.shard.name} at ({nearestTarget.shard.x},{' '}
                {nearestTarget.shard.y}) · DISTANCE: {nearestTarget.distance}{' '}
                UNITS
              </div>
            )}

            {error && <div className="error-alert">! {error}</div>}
            {lastTx && (
              <a
                className="tx-verify-btn"
                href={`${explorer}/tx/${lastTx}`}
                target="_blank"
                rel="noreferrer"
              >
                [ VERIFY TX ON MONAD EXPLORER ↗ ]
              </a>
            )}
          </div>
        </div>

        {/* Module 2: Leaderboard */}
        <div className="panel-module">
          <div className="hazard-tape" />
          <div className="module-header">PILOT RANKING</div>
          <ul className="ranking-table">
            {leaderboard.length === 0 ? (
              <li className="ranking-row">
                <span className="pilot-name">NO ACTIVE PILOTS</span>
              </li>
            ) : (
              leaderboard.slice(0, 5).map((entry, index) => {
                const isMe = account && entry.wallet.toLowerCase() === myWalletKey
                return (
                  <li
                    key={entry.wallet}
                    className={`ranking-row ${isMe ? 'active-pilot' : ''}`}
                  >
                    <span className="rank-num">#{index + 1}</span>
                    <span className="pilot-name">
                      {isMe ? 'YOU' : short(entry.wallet)}{' '}
                      {index === 0 && entry.score > 0 ? '👑' : ''}
                    </span>
                    <span className="pilot-score">{entry.score} PTS</span>
                  </li>
                )
              })
            )}
          </ul>
        </div>

        {/* Module 3: Tactical D-Pad Controller */}
        <div className="panel-module">
          <div className="hazard-tape" />
          <div className="module-header">CONTROLLER DECK</div>
          <div className="dpad-container">
            {!inArena ? (
              <button
                className="retro-btn orange-btn"
                disabled={!account || pending}
                onClick={() => transact('join')}
              >
                {pending ? 'SYNCING…' : 'ENTER ARENA'}
              </button>
            ) : (
              <>
                <div className="dpad-cross">
                  <button
                    className="dpad-btn up"
                    aria-label="Move up"
                    disabled={pending}
                    onClick={() => transact('move', [0, 1])}
                  >
                    ▲
                  </button>
                  <button
                    className="dpad-btn left"
                    aria-label="Move left"
                    disabled={pending}
                    onClick={() => transact('move', [-1, 0])}
                  >
                    ◀
                  </button>
                  <button
                    className="dpad-btn down"
                    aria-label="Move down"
                    disabled={pending}
                    onClick={() => transact('move', [0, -1])}
                  >
                    ▼
                  </button>
                  <button
                    className="dpad-btn right"
                    aria-label="Move right"
                    disabled={pending}
                    onClick={() => transact('move', [1, 0])}
                  >
                    ▶
                  </button>
                </div>
                <div className="dpad-hint">KEYBOARD: W A S D / ARROWS</div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
