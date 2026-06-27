# Live Poll dApp

A production-ready decentralized application (dApp) built on the **Stellar blockchain** using Soroban smart contracts. Users can connect their wallets, cast votes on a live on-chain poll, and track real-time results with full transaction transparency.

---

## 📁 Repository Structure

```
steller-yellow-belt/
├── live-poll-contract/          # Soroban Smart Contract (Rust)
│   ├── Cargo.toml
│   ├── Makefile
│   └── src/
│       ├── lib.rs               # Contract logic (vote, get_results)
│       └── test.rs              # Unit tests
│
├── live-poll-ui/                # Next.js Frontend
│   ├── package.json
│   ├── next.config.ts
│   ├── tsconfig.json
│   ├── app/
│   │   ├── page.tsx             # Main app page
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnect.tsx
│   │   │   ├── PollCard.tsx
│   │   │   └── ActivityFeed.tsx
│   │   └── lib/
│   │       ├── contract.ts      # Soroban contract interaction
│   │       ├── wallet.ts        # Wallet integration (StellarWalletsKit)
│   │       └── events.ts        # Contract event listener
│   └── public/
│       └── template.html
│
├── README.md
└── .gitignore
```

---

## 🚀 Smart Contract

**Deployed Address**: `CCYUDN6DSM4YJ3KZ7NSGFSK4UWI76JTCYI6VPVH3WH6MX44T7C2PNB2K`  
**Network**: Stellar Testnet ("Test SDF Network ; September 2015")

### Contract Functions
- `vote(option: u32, voter: Address)` — Cast a vote for a poll option (with anti-double-vote protection)
- `get_results()` — Retrieve current vote tallies

### Contract Features
- ✅ Anti-double-vote via persistent storage per voter address
- ✅ Contract events emitted on each vote (`poll`, `vote_cast`)
- ✅ Persistent `Vec<u32>` for vote counts per option

### Build & Test the Smart Contract

```bash
cd live-poll-contract
cargo test
cargo build
```

### Deploy
```bash
cd live-poll-contract
stellar contract build
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/hello_world.wasm \
  --network testnet \
  --source <YOUR_KEYPAIR_ALIAS>
```

---

## 💻 Frontend

**Tech Stack**: Next.js 16, React 19, @creit.tech/stellar-wallets-kit, @stellar/stellar-sdk, Tailwind CSS 4

### Features
- 🔗 Multi-wallet support: Freighter, Albedo, xBull, LOBSTR
- 🗳️ Vote on-chain with transaction signing
- 📊 Live poll results with animated progress bars
- 📡 Real-time activity feed polling events every 5 seconds
- ⏳ Transaction status display (pending / success / failed)
- ❌ Error handling for 3+ scenarios (wallet rejected, not connected, already voted)

### Components
- **WalletConnect** — Wallet selection, connection, and vote submission
- **PollCard** — Live results chart with transaction history
- **ActivityFeed** — Real-time event stream from the contract

### Run the Frontend

```bash
cd live-poll-ui
npm install
npm run dev
# Open http://localhost:3000
```

---

## ✅ Transaction Proof

```
https://stellar.expert/explorer/testnet/tx/9b220fbf5e2c268403830452d08d1de3e5586eee25371a543ec234ad604a83c3
```

**Status**: ✅ Success

---

## 📋 Submission Checklist

- [x] Soroban smart contract deployed to testnet
- [x] Deployed contract address in README
- [x] Smart contract with `vote` + `get_results` functions
- [x] Anti-double-vote protection with persistent storage
- [x] Contract events emitted on each vote
- [x] Multi-wallet integration (Freighter, Albedo, xBull, LOBSTR)
- [x] Contract called from frontend (vote function)
- [x] Transaction status visible (pending/success/failed)
- [x] Error handling for 3+ scenarios
- [x] Real-time updates via contract event polling (every 5s)
- [x] Frontend and smart contract in separate folders
- [x] README with contract address, proof, and setup instructions
- [x] Premium glassmorphism dark-themed UI

---

## 🎨 Wallets Supported

Freighter, Albedo, xBull, LOBSTR *(via @creit.tech/stellar-wallets-kit)*

---

**Status**: ✅ Complete — Production Ready