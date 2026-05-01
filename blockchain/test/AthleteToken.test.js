const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AthleteToken", function () {
  let athleteToken;
  let owner;
  let athlete;
  let buyer1;
  let buyer2;
  
  const TOKEN_PRICE = ethers.utils.parseEther("0.01"); // 0.01 ETH per token
  const INITIAL_SUPPLY = ethers.utils.parseUnits("100000", 18); // 100k tokens
  
  beforeEach(async function () {
    [owner, athlete, buyer1, buyer2] = await ethers.getSigners();
    
    const AthleteToken = await ethers.getContractFactory("AthleteToken");
    athleteToken = await AthleteToken.deploy(
      "Test Athlete Token",
      "TAT",
      athlete.address
    );
    await athleteToken.deployed();
  });
  
  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await athleteToken.owner()).to.equal(owner.address);
    });
    
    it("Should set correct token name and symbol", async function () {
      expect(await athleteToken.name()).to.equal("Test Athlete Token");
      expect(await athleteToken.symbol()).to.equal("TAT");
    });
    
    it("Should mint initial supply to contract", async function () {
      const contractBalance = await athleteToken.balanceOf(athleteToken.address);
      expect(contractBalance).to.equal(INITIAL_SUPPLY);
    });
    
    it("Should have correct token price", async function () {
      expect(await athleteToken.getTokenPrice()).to.equal(TOKEN_PRICE);
    });
  });
  
  describe("Token Purchase", function () {
    it("Should allow users to buy tokens", async function () {
      const tokensToBuy = ethers.utils.parseUnits("100", 18);
      const ethToPay = TOKEN_PRICE.mul(100);
      
      await expect(
        athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay })
      ).to.changeEtherBalance(buyer1, -ethToPay);
      
      const buyerBalance = await athleteToken.balanceOf(buyer1.address);
      expect(buyerBalance).to.equal(tokensToBuy);
    });
    
    it("Should refund excess payment", async function () {
      const tokensToBuy = ethers.utils.parseUnits("50", 18);
      const ethToPay = TOKEN_PRICE.mul(60); // Pay for 60 tokens, buy 50
      
      const expectedRefund = TOKEN_PRICE.mul(10);
      
      await expect(
        athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay })
      ).to.changeEtherBalance(buyer1, -(ethToPay - expectedRefund));
    });
    
    it("Should reject insufficient payment", async function () {
      const tokensToBuy = ethers.utils.parseUnits("100", 18);
      const insufficientEth = TOKEN_PRICE.mul(50); // Only pay for 50 tokens
      
      await expect(
        athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: insufficientEth })
      ).to.be.revertedWithCustomError(athleteToken, "InsufficientPayment");
    });
    
    it("Should reject zero amount purchase", async function () {
      await expect(
        athleteToken.connect(buyer1).buyTokens(0, { value: TOKEN_PRICE })
      ).to.be.revertedWithCustomError(athleteToken, "InvalidAmount");
    });
  });
  
  describe("Token Sale", function () {
    beforeEach(async function () {
      // Give buyer1 some tokens first
      const tokensToBuy = ethers.utils.parseUnits("1000", 18);
      const ethToPay = TOKEN_PRICE.mul(1000);
      
      await athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay });
    });
    
    it("Should allow users to sell tokens back", async function () {
      const tokensToSell = ethers.utils.parseUnits("100", 18);
      const expectedEth = TOKEN_PRICE.mul(100);
      
      await expect(
        athleteToken.connect(buyer1).sellTokens(tokensToSell)
      ).to.changeEtherBalance(buyer1, expectedEth);
      
      const buyerBalance = await athleteToken.balanceOf(buyer1.address);
      expect(buyerBalance).to.equal(ethers.utils.parseUnits("900", 18));
    });
    
    it("Should reject selling more tokens than owned", async function () {
      const tokensToSell = ethers.utils.parseUnits("2000", 18); // More than owned
      
      await expect(
        athleteToken.connect(buyer1).sellTokens(tokensToSell)
      ).to.be.revertedWithCustomError(athleteToken, "InsufficientBalance");
    });
    
    it("Should reject zero amount sale", async function () {
      await expect(
        athleteToken.connect(buyer1).sellTokens(0)
      ).to.be.revertedWithCustomError(athleteToken, "InvalidAmount");
    });
  });
  
  describe("Revenue Distribution", function () {
    beforeEach(async function () {
      // Generate some revenue by selling tokens
      const tokensToBuy = ethers.utils.parseUnits("1000", 18);
      const ethToPay = TOKEN_PRICE.mul(1000);
      
      await athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay });
    });
    
    it("Should allow owner to distribute revenue to athlete", async function () {
      const distributionAmount = ethers.utils.parseEther("1");
      
      await expect(
        athleteToken.distributeRevenue(athlete.address, distributionAmount)
      ).to.changeEtherBalance(athlete, distributionAmount);
      
      expect(await athleteToken.athleteRevenue(athlete.address)).to.equal(distributionAmount);
    });
    
    it("Should reject distribution from non-owner", async function () {
      const distributionAmount = ethers.utils.parseEther("1");
      
      await expect(
        athleteToken.connect(buyer1).distributeRevenue(athlete.address, distributionAmount)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });
  
  describe("Pause Functionality", function () {
    it("Should allow owner to pause contract", async function () {
      await athleteToken.pause();
      expect(await athleteToken.paused()).to.be.true;
    });
    
    it("Should prevent token purchases when paused", async function () {
      await athleteToken.pause();
      
      const tokensToBuy = ethers.utils.parseUnits("100", 18);
      const ethToPay = TOKEN_PRICE.mul(100);
      
      await expect(
        athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay })
      ).to.be.revertedWithCustomError(athleteToken, "ContractPaused");
    });
    
    it("Should prevent token sales when paused", async function () {
      // Give buyer1 tokens first
      const tokensToBuy = ethers.utils.parseUnits("1000", 18);
      const ethToPay = TOKEN_PRICE.mul(1000);
      await athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay });
      
      // Pause contract
      await athleteToken.pause();
      
      const tokensToSell = ethers.utils.parseUnits("100", 18);
      await expect(
        athleteToken.connect(buyer1).sellTokens(tokensToSell)
      ).to.be.revertedWithCustomError(athleteToken, "ContractPaused");
    });
  });
  
  describe("View Functions", function () {
    it("Should return correct available supply", async function () {
      const availableSupply = await athleteToken.getAvailableSupply();
      expect(availableSupply).to.equal(INITIAL_SUPPLY);
    });
    
    it("Should return correct user balance", async function () {
      const tokensToBuy = ethers.utils.parseUnits("100", 18);
      const ethToPay = TOKEN_PRICE.mul(100);
      
      await athleteToken.connect(buyer1).buyTokens(tokensToBuy, { value: ethToPay });
      
      const userBalance = await athleteToken.getUserBalance(buyer1.address);
      expect(userBalance).to.equal(tokensToBuy);
    });
  });
});
