const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Marketplace", function () {
  let nft, market, owner, buyer;

  beforeEach(async function () {
    [owner, buyer] = await ethers.getSigners();

    const NFT = await ethers.getContractFactory("MyNFT");
    nft = await NFT.deploy();

    const Market = await ethers.getContractFactory("Marketplace");
    market = await Market.deploy();
  });

  it("Should mint an NFT", async function () {
    await nft.mintNFT(owner.address, "ipfs://test-uri");
    expect(await nft.ownerOf(0)).to.equal(owner.address);
  });

  it("Should list an NFT", async function () {
    await nft.mintNFT(owner.address, "ipfs://test-uri");
    await nft.approve(await market.getAddress(), 0);
    await market.listNFT(await nft.getAddress(), 0, ethers.parseEther("1"));

    const listing = await market.listings(await nft.getAddress(), 0);
    expect(listing.price).to.equal(ethers.parseEther("1"));
  });

  it("Should buy an NFT", async function () {
    await nft.mintNFT(owner.address, "ipfs://test-uri");
    await nft.approve(await market.getAddress(), 0);
    await market.listNFT(await nft.getAddress(), 0, ethers.parseEther("1"));

    await market.connect(buyer).buyNFT(await nft.getAddress(), 0, {
      value: ethers.parseEther("1")
    });

    expect(await nft.ownerOf(0)).to.equal(buyer.address);
  });
});