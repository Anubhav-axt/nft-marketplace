const { ethers } = require("hardhat");

async function main() {
  const NFT = await ethers.getContractFactory("MyNFT");
  const nft = await NFT.deploy();
  await nft.waitForDeployment();
  console.log("MyNFT deployed to:", await nft.getAddress());

  const Market = await ethers.getContractFactory("Marketplace");
  const market = await Market.deploy();
  await market.waitForDeployment();
  console.log("Marketplace deployed to:", await market.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});