// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Marketplace {
    struct Listing {
        address seller;
        uint256 price;
    }

    mapping(address => mapping(uint256 => Listing)) public listings;

    event NFTListed(address indexed nft, uint256 indexed tokenId, uint256 price);
    event NFTSold(address indexed nft, uint256 indexed tokenId, address buyer);
    event NFTCancelled(address indexed nft, uint256 indexed tokenId);

    function listNFT(address nftAddress, uint256 tokenId, uint256 price) external {
        require(price > 0, "Price must be > 0");
        IERC721 nft = IERC721(nftAddress);
        require(nft.ownerOf(tokenId) == msg.sender, "Not owner");
        require(nft.getApproved(tokenId) == address(this), "Marketplace not approved");

        listings[nftAddress][tokenId] = Listing(msg.sender, price);
        emit NFTListed(nftAddress, tokenId, price);
    }

    function buyNFT(address nftAddress, uint256 tokenId) external payable {
        Listing memory item = listings[nftAddress][tokenId];
        require(item.price > 0, "Not listed");
        require(msg.value >= item.price, "Insufficient ETH");

        delete listings[nftAddress][tokenId];
        IERC721(nftAddress).safeTransferFrom(item.seller, msg.sender, tokenId);
        payable(item.seller).transfer(item.price);

        emit NFTSold(nftAddress, tokenId, msg.sender);
    }

    function cancelListing(address nftAddress, uint256 tokenId) external {
        require(listings[nftAddress][tokenId].seller == msg.sender, "Not seller");
        delete listings[nftAddress][tokenId];
        emit NFTCancelled(nftAddress, tokenId);
    }
}