const NFT_ADDRESS = "0x53d699acAE22724bcC068E6A2723E86874d6E551";
const MARKET_ADDRESS = "0x142e51382Ef9825f63AFc9f50FA7F9023b61ec4F";

const NFT_ABI = [
  "function mintNFT(address recipient, string memory tokenURI) public returns (uint256)",
  "function approve(address to, uint256 tokenId) public",
  "function ownerOf(uint256 tokenId) public view returns (address)"
];

const MARKET_ABI = [
  "function listNFT(address nftAddress, uint256 tokenId, uint256 price) external",
  "function buyNFT(address nftAddress, uint256 tokenId) external payable",
  "function cancelListing(address nftAddress, uint256 tokenId) external"
];

let provider, signer;

async function connectWallet() {
  if (!window.ethereum) return alert("Please install MetaMask!");
  provider = new ethers.providers.Web3Provider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = provider.getSigner();
  const address = await signer.getAddress();
  document.getElementById("walletAddress").innerText = "Connected: " + address;
  document.getElementById("status").innerText = "Wallet connected ✅";
}

async function mintNFT() {
  const uri = document.getElementById("mintURI").value;
  const contract = new ethers.Contract(NFT_ADDRESS, NFT_ABI, signer);
  const tx = await contract.mintNFT(await signer.getAddress(), uri);
  await tx.wait();
  document.getElementById("status").innerText = "NFT Minted ✅";
}

async function listNFT() {
  const tokenId = document.getElementById("listTokenId").value;
  const price = document.getElementById("listPrice").value;
  const nft = new ethers.Contract(NFT_ADDRESS, NFT_ABI, signer);
  const market = new ethers.Contract(MARKET_ADDRESS, MARKET_ABI, signer);

  const approveTx = await nft.approve(MARKET_ADDRESS, tokenId);
  await approveTx.wait();

  const listTx = await market.listNFT(NFT_ADDRESS, tokenId, ethers.utils.parseEther(price));
  await listTx.wait();
  document.getElementById("status").innerText = "NFT Listed ✅";
}

async function buyNFT() {
  const tokenId = document.getElementById("buyTokenId").value;
  const price = document.getElementById("buyPrice").value;
  const market = new ethers.Contract(MARKET_ADDRESS, MARKET_ABI, signer);

  const tx = await market.buyNFT(NFT_ADDRESS, tokenId, {
    value: ethers.utils.parseEther(price)
  });
  await tx.wait();
  document.getElementById("status").innerText = "NFT Purchased ✅";
}