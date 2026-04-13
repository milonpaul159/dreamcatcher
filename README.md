<div align="center">

# 🌌 DreamCatcher — Nocturnal Legacy

**Transform your dreams into permanent, AI-generated NFT art on the blockchain.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?logo=solidity&logoColor=white)](https://soliditylang.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<br />

<p>
  <em>A decentralized platform that bridges the ephemeral human subconscious with the permanent digital ledger.<br/>
  Describe your dream → AI generates the visual → Mint it as an ERC-721 NFT on NERO Chain.</em>
</p>

---

</div>

<br/>

## ✨ Overview

**DreamCatcher** is a full-stack Web3 application that lets users describe their dreams in natural language, generates stunning visual artwork from those descriptions using **Stability AI**, and mints the results as ERC-721 NFTs on the **NERO Chain** — a high-performance, EVM-compatible blockchain.

The entire experience is wrapped in a dark, atmospheric **"Midnight Nebula"** UI built with glassmorphism, gradient animations, and responsive design that evokes the mystery of the sleeping mind.

<br/>

## 🏗️ Architecture

```
dreamcatcher/
├── app/                        # Next.js App Router
│   ├── api/
│   │   ├── generate-image/     # Stability AI image generation endpoint
│   │   └── upload-metadata/    # IPFS metadata upload via Pinata
│   ├── components/
│   │   ├── Gallery.tsx         # On-chain NFT gallery viewer
│   │   ├── LandingHero.tsx     # Animated hero section
│   │   ├── MintForm.tsx        # Dream input & minting flow
│   │   └── WalletConnect.tsx   # MetaMask wallet integration
│   ├── layout.tsx              # Root layout with Geist fonts
│   ├── page.tsx                # Main application page
│   └── globals.css             # Global styles
├── contract/
│   └── DreamCatcher.sol        # ERC-721 smart contract (Solidity 0.8.20)
├── lib/
│   ├── abi.ts                  # Contract ABI definition
│   ├── contract.ts             # Contract address & helpers
│   └── ethers.ts               # Ethers.js provider/signer setup
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
├── biome.json                  # Biome linter/formatter config
├── tsconfig.json               # TypeScript configuration
└── package.json
```

<br/>

## 🔧 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 16, React 19 | SSR, App Router, Server Components |
| **Styling** | Tailwind CSS 4, Geist Font | Glassmorphic UI, responsive design |
| **Language** | TypeScript 5 | Type-safe development |
| **Blockchain** | NERO Chain (EVM) | Low-cost, high-speed NFT minting |
| **Smart Contract** | Solidity 0.8.20, OpenZeppelin | ERC-721 token standard |
| **Web3** | Ethers.js 6 | Wallet connection, contract interaction |
| **AI** | Stability AI API | Dream-to-image generation |
| **Storage** | IPFS via Pinata | Decentralized metadata & image hosting |
| **Linting** | Biome | Fast, unified linting & formatting |
| **Icons** | Lucide React | Modern icon library |

<br/>

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **MetaMask** browser extension
- **NERO Chain** network configured in MetaMask
- API keys for **Stability AI** and **Pinata**

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/dreamcatcher.git
cd dreamcatcher

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
STABILITY_API_KEY=your_stability_ai_key
PINATA_JWT=your_pinata_jwt_token
NEXT_PUBLIC_CONTRACT_ADDRESS=0x53A3D8DeD3fCFA04f71C9B870a8F1b7284c16Bf1
```

### Development

```bash
# Start the development server
npm run dev

# Lint the codebase
npm run lint

# Format code
npm run format
```

The app will be running at **http://localhost:3000**

<br/>

## 📜 Smart Contract

The `DreamCatcher.sol` contract is a minimal, gas-efficient ERC-721 implementation built with OpenZeppelin v5:

| Feature | Details |
|---------|---------|
| **Token Name** | DreamCatcher |
| **Symbol** | DREAM |
| **Standard** | ERC-721 |
| **Minting** | Open — any wallet can mint |
| **Metadata** | Per-token IPFS URI storage |
| **Network** | NERO Chain (EVM-compatible) |
| **Contract Address** | `0x53A3D8DeD3fCFA04f71C9B870a8F1b7284c16Bf1` |

### Key Functions

```solidity
mint(string calldata uri)     // Mint a new Dream Shard with IPFS metadata
tokenURI(uint256 tokenId)     // Get metadata URI for a token
totalSupply()                 // Total tokens minted
```

<br/>

## 🎨 User Flow

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Connect Wallet  │────▶│  Describe Dream   │────▶│  AI Generates   │
│   (MetaMask)     │     │  (Natural Text)   │     │   Artwork       │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
┌─────────────────┐     ┌──────────────────┐              │
│  View in Gallery │◀────│  Mint as NFT     │◀─────────────┘
│  (On-Chain Data) │     │  (NERO Chain)    │
└─────────────────┘     └──────────────────┘
```

1. **Connect** — Link your MetaMask wallet to the NERO Chain network
2. **Whisper** — Describe your dream in the text input
3. **Manifest** — AI transforms your words into a high-fidelity visual
4. **Seal** — Upload metadata to IPFS and mint the NFT on-chain
5. **Browse** — View all minted Dream Shards in the on-chain gallery

<br/>

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run Biome linter |
| `npm run format` | Format code with Biome |

<br/>

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

<br/>

---

<div align="center">
  <sub>Built with 💜 using Next.js, NERO Chain & Stability AI</sub>
</div>
