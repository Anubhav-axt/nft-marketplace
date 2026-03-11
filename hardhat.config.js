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
      url: "https://eth-sepolia.g.alchemy.com/v2/bsOJC4BLOkbbbpxWH7eyC",
      accounts: ["974fa0d213094f351a2063d9cb047d3e2b7114f61bc0e2afef181d92ea7a71fa"]
    }
  }
};