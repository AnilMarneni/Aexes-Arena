<div align="center">

```
   ___   _______  _______  ____    ___   ____  _______  _  _   ___  
  / _ | / __/ _ \/ __/ _ \/ __/   / _ | / __ \/ __/ _ \/ |/ / / _ | 
 / __ |/ _// // / _// // /\ \    / __ |/ /_/ / _// // /    / / __ | 
/_/ |_/___/____/___/____/___/   /_/ |_/_/ \_\___/_//_/_/|_/ /_/ |_| 
                   // VIPER PROTOCOL //
```

# 🕹️ AEXES ARENA // VIPER PROTOCOL
### *Autonomous On-Chain Multiplayer Cyber Snake & Shard Harvester on Monad*

[![Monad Testnet](https://img.shields.io/badge/Network-Monad%20Testnet%20(10143)-00e5ff?style=for-the-badge&logo=ethereum&logoColor=white)](https://testnet.monadexplorer.com)
[![Smart Contract](https://img.shields.io/badge/Contract-0xa893...907c-ff5500?style=for-the-badge&logo=solidity&logoColor=white)](https://testnet.monadexplorer.com/address/0xa89355a37E3486a4d736aA53079addCEFb29907c)
[![Deployment Status](https://img.shields.io/badge/Deployment-Live%20Production-00ff66?style=for-the-badge&logo=vercel&logoColor=white)](https://aexes-arena-monad.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-00ff66?style=for-the-badge)](LICENSE)

[🌐 Launch Live DApp](https://aexes-arena-monad.vercel.app/) • [📜 Verified Smart Contract](https://testnet.monadexplorer.com/address/0xa89355a37E3486a4d736aA53079addCEFb29907c) • [📖 Architecture & Docs](#️-technical-architecture)

</div>

---

## 📑 Table of Contents
- [⚡ Protocol Deployments & Network Details](#-protocol-deployments--network-details)
- [🎮 Overview & Autonomous World Architecture](#-overview--autonomous-world-architecture)
- [✨ Core Features & Gameplay Mechanics](#-core-features--gameplay-mechanics)
- [🏗️ Technical Architecture](#️-technical-architecture)
- [⚡ Parallel EVM Execution & Concurrency](#-parallel-evm-execution--concurrency)
- [💎 Protocol Economics & Game Theory](#-protocol-economics--game-theory)
- [📜 Smart Contract Specification](#-smart-contract-specification)
- [🕹️ Controls & Navigation](#️-controls--navigation)
- [🚀 Local Development & Quickstart](#-local-development--quickstart)
- [⚙️ Environment Configuration](#️-environment-configuration)
- [🗺️ Protocol Roadmap](#️-protocol-roadmap)
- [📄 License](#-license)

---

## ⚡ Protocol Deployments & Network Details

| Parameter | Value / Direct Link |
| :--- | :--- |
| **🌐 Production DApp** | [aexes-arena-monad.vercel.app](https://aexes-arena-monad.vercel.app/) |
| **📜 Contract Address** | [`0xa89355a37E3486a4d736aA53079addCEFb29907c`](https://testnet.monadexplorer.com/address/0xa89355a37E3486a4d736aA53079addCEFb29907c) |
| **🔗 Block Explorer** | [Monad Testnet Explorer](https://testnet.monadexplorer.com) |
| **⛓️ Chain ID** | `10143` (`0x279f` in hexadecimal) |
| **⚡ Monad RPC Endpoint** | `https://testnet-rpc.monad.xyz` |
| **💎 Native Gas Currency** | `MON` (18 Decimals) |

---

## 🎮 Overview & Autonomous World Architecture

**Aexes Arena // Viper Protocol** is a 100% autonomous, wallet-native multiplayer cyber snake arcade game built natively on the **Monad Blockchain**.

> **Decentralized Game Paradigm**: Traditional Web3 games rely heavily on centralized cloud servers (AWS, WebSockets, Firebase) while using the blockchain merely for cosmetic NFT gating. If the server goes dark, the game dies.
> 
> **The Autonomous World Model**: Aexes Arena operates with **Zero centralized game servers and Zero private databases**. The Monad EVM serves as the definitive state machine, physics engine, and multiplayer event relay. Any client, bot, or autonomous AI agent can permissionlessly read, render, and execute state transitions directly on-chain.

---

## ✨ Core Features & Gameplay Mechanics

```
┌────────────────────────────────────────────────────────────────────────┐
│ [● ONLINE] MONAD TESTNET · VIPER PROTOCOL · SECTOR 01    [🔊 AUDIO ON]  │
│ AEXES // ARENA                             [PILOT ID: 0x7a2...4c9b]    │
├────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌─────────────────┐ │
│ │ SCORE // PTS │ │ SHARDS EATEN │ │ ACTIVE COMBO │ │ TAIL NODES      │ │
│ │    002850    │ │     0014     │ │ x3 BOOST 🔥  │ │    06 NODES     │ │
│ └──────────────┘ └──────────────┘ └──────────────┘ └─────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```

### 1. 📐 $25 \times 25$ Discrete Tactical Matrix
- Discrete coordinate space spanning $[-12, -12]$ to $[+12, +12]$.
- Outer laser hazard perimeter, corner blast shields, and central cross-axial power conduits.

### 2. 💎 Dynamic Shard Harvesting
Three tiers of energy collectibles spawn across open sector coordinates:
- **● Plasma Orbs** (+10 pts, Cyan `#00e5ff`): Standard high-frequency energy nodes.
- **◆ Overdrive Cells** (+25 pts, Amber `#ffaa00`): Concentrated power crystals.
- **★ Quantum Cores** (+50 pts, Crimson `#ff3b30`): Rare hyper-dimensional reactors.

### 3. 🐍 Reactive Snake Tail Growth
- Harvesting shards dynamically attaches trailing kinetic nodes behind your pilot vessel.
- Tail nodes calculate previous coordinate histories in your unique deterministic wallet color (`--player-color`).

### 4. 🔥 Combo Multipliers & Tactical Feedback Popups
- Successive shard captures within a 6-second window trigger combo scaling multipliers (`x2`, `x3`, `x4`...) with accelerated point accrual.
- High-contrast floating score popups and tactical HUD notifications render upon collection.

### 5. 👑 Reigning Arena Champion Crown
- The top-ranked pilot on the live decentralized leaderboard is dynamically crowned with a real-time floating cyber trophy (`👑`).

### 6. 🎵 Zero-Asset Chiptune Audio Synthesizer
- **136 BPM Retro Soundtrack**: Custom synthesized Web Audio API sound generator with driving electro bassline, 8-bit pulse arpeggios, lead melody, and synthesized drum noise.
- **Dedicated Hardware Controls**: Independent `[🎵 BGM ON/OFF]` and `[🔊 SFX ON/OFF]` telemetry toggles.

### 7. 🕹️ Industrial Cyber-Tactical CRT HUD
- Scanline raster overlay, RGB subpixel phosphor mask, recessed green/amber LCD telemetry monitors, corner structural rivets (`✚`), and 3D mechanical bevels.

---

## 🏗️ Technical Architecture

```mermaid
graph TD
    A[React 19 Cyberpunk Frontend] -->|1. Sign join/move Transaction| B[BrowserProvider / Web3 Wallet]
    B -->|2. Broadcast Transaction| C[Monad High-Throughput EVM Node]
    C -->|3. State Execution & emit Moved| D[(Monad Smart Contract Storage)]
    D -->|4. Query Filter Moved Events| E[JsonRpcProvider / Monad RPC]
    E -->|5. Multi-Peer State Sync 3.0s| A
```

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + Vite 8 | Ultra-low latency rendering, Hot Module Replacement & reactive state |
| **Blockchain Bridge** | Ethers.js v6 | EVM JSON-RPC provider, Signer orchestration & event filter pipeline |
| **Sound Engine** | Web Audio API | Zero-asset, low-footprint chiptune soundtrack & procedural SFX synth |
| **Styling & Shaders** | Custom CSS3 Matrix | CRT Scanline raster, 3D tactile mechanical buttons & LCD telemetry |
| **Smart Contract** | Solidity ^0.8.20 | On-chain coordinate storage, state verification & event log dispatch |

---

## ⚡ Parallel EVM Execution & Concurrency

Monad's pipelined execution and superscalar parallel EVM provide the exact foundation required for fully on-chain multiplayer worlds:

- **Isolated Storage Slots**: Player coordinate states (`x`, `y`, `joined`) reside in separate storage partitions indexed by `msg.sender`, enabling parallel transaction execution without state locks.
- **Sub-Second Finality**: Immediate state commitments allow high-frequency pilot navigation without waiting for conventional block confirmation bottlenecks.
- **Low Gas Overhead**: Minimal state footprint ensures permissionless on-chain movement remains viable at scale.

---

## 💎 Protocol Economics & Game Theory

1. **Wager Battle Royales**: Smart contract escrow pools where entering pilots stake `MON`, and survival rankings/shard scores determine autonomous prize distributions.
2. **On-Chain Bounty System**: Pilots place smart contract bounties on the reigning `#1 Arena Champion`, automatically rewarding whichever player out-scores or overtakes the leader.
3. **Cosmetic Chassis & Trail Minting**: Monad token burn/escrow mechanics allowing pilots to unlock verifiable on-chain ship chassis and laser trail color profiles.

---

## 📜 Smart Contract Specification

**Live Deployment**: [`0xa89355a37E3486a4d736aA53079addCEFb29907c`](https://testnet.monadexplorer.com/address/0xa89355a37E3486a4d736aA53079addCEFb29907c)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IAexesArena {
    // View Functions
    function joined(address player) external view returns (bool);
    function x(address player) external view returns (int32);
    function y(address player) external view returns (int32);

    // State Changing Functions
    function join() external;
    function move(int32 dx, int32 dy) external;

    // Events
    event Moved(address indexed player, int32 x, int32 y);
}
```

---

## 🕹️ Controls & Navigation

| Action | Keyboard Binding | D-Pad Button | Description |
| :--- | :--- | :--- | :--- |
| **Move Up** | `W` or `↑ Arrow` | `▲` | Translates player coordinate by $(0, +1)$ |
| **Move Left** | `A` or `← Arrow` | `◀` | Translates player coordinate by $(-1, 0)$ |
| **Move Down** | `S` or `↓ Arrow` | `▼` | Translates player coordinate by $(0, -1)$ |
| **Move Right** | `D` or `→ Arrow` | `▶` | Translates player coordinate by $(+1, 0)$ |
| **Toggle Music** | Header Button | `[🎵 BGM ON/OFF]` | Toggles 136 BPM procedural chiptune background music |
| **Toggle SFX** | Header Button | `[🔊 SFX ON/OFF]` | Toggles tactile clicks, movement chimes, and pickup audio |

---

## 🚀 Local Development & Quickstart

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ or v20+
- [MetaMask](https://metamask.io/) or any compatible Web3 EVM wallet connected to Monad Testnet

### 1. Clone Repository
```bash
git clone https://github.com/AnilMarneni/Aexes-Arena.git
cd Aexes-Arena
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root:
```env
VITE_ARENA_ADDRESS=0xa89355a37E3486a4d736aA53079addCEFb29907c
VITE_MONAD_RPC=https://testnet-rpc.monad.xyz
VITE_DEPLOYMENT_BLOCK=0
```

### 4. Start Local Development Server
```bash
npm run dev
```
Open **`http://localhost:5173/`** in your browser.

### 5. Build for Production
```bash
npm run build
```

---

## ⚙️ Environment Configuration

| Variable | Description | Production Default |
| :--- | :--- | :--- |
| `VITE_ARENA_ADDRESS` | Deployed Arena Smart Contract address on Monad | `0xa89355a37E3486a4d736aA53079addCEFb29907c` |
| `VITE_MONAD_RPC` | High-throughput Monad JSON-RPC endpoint | `https://testnet-rpc.monad.xyz` |
| `VITE_DEPLOYMENT_BLOCK`| Starting block height for event log filtering optimization | `0` |

---

## 🗺️ Protocol Roadmap

- [x] **Phase 1: Genesis Matrix (Live)**: Autonomous grid matrix, shard harvesting, procedural audio synthesizer, real-time leaderboard, and responsive cyber CRT HUD.
- [ ] **Phase 2: Session Keys (ERC-4337)**: Gasless and confirmation-free instantaneous keystroke execution via ephemeral session keys.
- [ ] **Phase 3: Autonomous Arena Pools**: On-chain wagering contracts with automated winner distributions and bounty hunters.
- [ ] **Phase 4: Autonomous Agent Pilot SDK**: Permissionless Python / Rust SDK enabling autonomous AI agents and reinforcement learning bots to compete alongside human pilots.

---

## 📄 License

Distributed under the **MIT License**. Open-source, decentralized, and autonomous forever on Monad.
