# 🛒 NFT Marketplace

A beginner-friendly NFT Marketplace built on the Ethereum Sepolia testnet. Users can **mint**, **list**, and **buy** NFTs directly from their browser using MetaMask.

---

## 🌐 Live Contract Addresses (Sepolia Testnet)

| Contract | Address |
|---|---|
| MyNFT | `0x53d699acAE22724bcC068E6A2723E86874d6E551` |
| Marketplace | `0x142e51382Ef9825f63AFc9f50FA7F9023b61ec4F` |

> You can view them live on [Sepolia Etherscan](https://sepolia.etherscan.io)

---

## 🧠 What is this project?

This is a **Web3 application** — meaning it runs on the blockchain instead of a normal server. Here's what it does:

- 🖼️ **Mint NFT** — Create your own NFT by providing an IPFS metadata link
- 🏷️ **List NFT** — Put your NFT up for sale at a price you choose (in ETH)
- 💰 **Buy NFT** — Purchase any listed NFT and it gets sent to your wallet

All of this happens on the **Ethereum blockchain** — no middleman, no company in between!

---

## 🛠️ Tech Stack

| Layer | Tool |
|---|---|
| Smart Contracts | Solidity + OpenZeppelin |
| Dev Environment | Hardhat |
| Blockchain Network | Ethereum Sepolia Testnet |
| Frontend | HTML + JavaScript |
| Wallet | MetaMask |
| Blockchain RPC | Alchemy |
| NFT Metadata | IPFS |

---

## 📁 Project Structure

```
nft-marketplace/
├── contracts/
│   ├── MyNFT.sol            ← ERC-721 NFT contract
│   └── Marketplace.sol      ← Buy/sell/list logic
├── scripts/
│   ├── deploy.js            ← Deploys contracts to blockchain
│   └── frontend/
│       ├── index.html       ← The webpage users see
│       └── app.js           ← Connects webpage to blockchain
├── test/
│   └── marketplace.test.js  ← Tests to verify contracts work
└── hardhat.config.js        ← Hardhat configuration
```

---

## ⚙️ How to Set Up (Step by Step)

### Step 1 — Install Node.js
Download and install Node.js from [nodejs.org](https://nodejs.org)

### Step 2 — Clone or create the project folder
```bash
mkdir nft-marketplace
cd nft-marketplace
npm init -y
```

### Step 3 — Install Hardhat and dependencies
```bash
npm install --save-dev hardhat@^2.28.0 "@nomicfoundation/hardhat-toolbox@hh2"
npx hardhat init
```
> Choose **"Create a JavaScript project"** when asked

### Step 4 — Install OpenZeppelin contracts
```bash
npm install @openzeppelin/contracts
```

### Step 5 — Add your contract files
Paste `MyNFT.sol` and `Marketplace.sol` into the `contracts/` folder.

### Step 6 — Configure Hardhat
Replace everything in `hardhat.config.js` with:
```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: {
    version: "0.8.28",
    settings: {
      evmVersion: "cancun"
    }
  },
  networks: {
    sepolia: {
      url: "YOUR_ALCHEMY_RPC_URL",
      accounts: ["YOUR_METAMASK_PRIVATE_KEY"]
    }
  }
};
```

### Step 7 — Compile the contracts
```bash
npx hardhat compilation 
```
> You should see: `Compiled 2 Solidity files successfully ✅`

### Step 8 — Run tests
```bash
npx hardhat test
```
> You should see 3 tests passing ✅

### Step 9 — Deploy to Sepolia
```bash
npx hardhat run scripts/deploy.js --network sepolia
```
> Copy the two contract addresses printed in the terminal

### Step 10 — Update frontend
Paste your contract addresses in `scripts/frontend/app.js`:
```javascript
const NFT_ADDRESS = "YOUR_MYNFT_ADDRESS";
const MARKET_ADDRESS = "YOUR_MARKETPLACE_ADDRESS";
```

### Step 11 — Open the app
Open `scripts/frontend/index.html` in Chrome and connect your MetaMask wallet!

---

## 🧪 How to Use the App

1. **Connect Wallet** — Click "Connect MetaMask" and approve the connection
2. **Mint NFT** — Paste an IPFS URI and click "Mint NFT", confirm in MetaMask
3. **List NFT** — Enter Token ID `0` and a price in ETH, click "List NFT", confirm twice in MetaMask
4. **Buy NFT** — Enter Token ID `0` and the price, click "Buy NFT", confirm in MetaMask

---

## 🔑 What You Need Before Deploying

| Requirement | Where to Get It |
|---|---|
| MetaMask Wallet | [metamask.io](https://metamask.io) |
| Alchemy RPC URL | [alchemy.com](https://alchemy.com) — create free account, make Sepolia app |
| Sepolia Test ETH | [faucet.google.com/faucet/sepolia](https://faucet.google.com/faucet/sepolia) |

---

## ⚠️ Important Security Notes

- **Never share your private key** with anyone
- **Never commit your private key** to GitHub
- This project uses **Sepolia testnet** — the ETH here has no real value, it's just for testing
- For a real production app, always get a **security audit** of your smart contracts

---

## 📚 Concepts You Learn From This Project

- ✅ What are Smart Contracts
- ✅ How ERC-721 (NFT) standard works
- ✅ How to write and deploy Solidity contracts
- ✅ How MetaMask connects a website to the blockchain
- ✅ Difference between Web2 and Web3
- ✅ How IPFS stores NFT metadata
- ✅ How to use Hardhat for development and testing

---

## 🚀 Future Improvements

- [ ] Display NFT images from IPFS metadata
- [ ] Show all listed NFTs in a gallery
- [ ] Add auction/bidding feature
- [ ] Deploy frontend to Vercel
- [ ] Add listing fees (% cut on each sale)

---

## 👨‍💻 Built With

- [Solidity](https://soliditylang.org/)
- [Hardhat](https://hardhat.org/)
- [OpenZeppelin](https://openzeppelin.com/)
- [Ethers.js](https://ethers.org/)
- [Alchemy](https://alchemy.com/)
- [MetaMask](https://metamask.io/)