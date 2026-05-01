const { ethers } = require('ethers');

// Provider setup
const provider = new ethers.JsonRpcProvider(
  process.env.POLYGON_MUMBAI_RPC_URL
);

// Wallet setup
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// AthleteToken ABI (simplified version)
const ATHLETE_TOKEN_ABI = [
  "function buyTokens(uint256 amount) external payable",
  "function sellTokens(uint256 amount) external",
  "function distributeRevenue(address athlete, uint256 amount) external",
  "function balanceOf(address account) external view returns (uint256)",
  "function transfer(address to, uint256 amount) external returns (bool)",
  "function getTokenPrice() external view returns (uint256)",
  "function getAvailableSupply() external view returns (uint256)",
  "function getUserBalance(address user) external view returns (uint256)",
  "event TokensPurchased(address indexed buyer, uint256 amount, uint256 paid)",
  "event TokensSold(address indexed seller, uint256 amount, uint256 received)",
  "event RevenueDistributed(address indexed athlete, uint256 amount)"
];

// Deploy athlete token contract
const deployAthleteToken = async (name, symbol, athleteAddress) => {
  try {
    // Contract bytecode (you would get this from compiled contract)
    const contractBytecode = "0x608060405234801561001057600080fd5b50..."; // This would be the actual bytecode
    
    // Contract ABI
    const contractABI = [
      "constructor(string memory name, string memory symbol, address athlete)"
    ];
    
    const contractFactory = new ethers.ContractFactory(contractABI, contractBytecode, wallet);
    
    const contract = await contractFactory.deploy(name, symbol, athleteAddress);
    await contract.deployed();
    
    console.log(`AthleteToken deployed to: ${contract.address}`);
    return contract.address;
  } catch (error) {
    console.error('Contract deployment error:', error);
    throw error;
  }
};

// Buy tokens from athlete contract
const buyTokens = async (contractAddress, buyerAddress, tokenAmount, ethAmount) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, wallet);
    
    // Calculate required ETH
    const tokenPrice = await contract.getTokenPrice();
    const requiredEth = tokenPrice.mul(tokenAmount);
    
    if (ethers.utils.parseEther(ethAmount).lt(requiredEth)) {
      throw new Error('Insufficient ETH amount');
    }
    
    // Execute buyTokens function
    const tx = await contract.buyTokens(tokenAmount, {
      value: requiredEth,
      from: buyerAddress
    });
    
    const receipt = await tx.wait();
    
    console.log(`Tokens purchased: ${tokenAmount}, Transaction hash: ${receipt.transactionHash}`);
    return receipt.transactionHash;
  } catch (error) {
    console.error('Buy tokens error:', error);
    throw error;
  }
};

// Sell tokens to athlete contract
const sellTokens = async (contractAddress, sellerAddress, tokenAmount) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, wallet);
    
    // Check user balance
    const userBalance = await contract.getUserBalance(sellerAddress);
    if (userBalance.lt(tokenAmount)) {
      throw new Error('Insufficient token balance');
    }
    
    // Execute sellTokens function
    const tx = await contract.sellTokens(tokenAmount, {
      from: sellerAddress
    });
    
    const receipt = await tx.wait();
    
    console.log(`Tokens sold: ${tokenAmount}, Transaction hash: ${receipt.transactionHash}`);
    return receipt.transactionHash;
  } catch (error) {
    console.error('Sell tokens error:', error);
    throw error;
  }
};

// Get token balance
const getTokenBalance = async (contractAddress, userAddress) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, provider);
    const balance = await contract.balanceOf(userAddress);
    return formatEther(balance);
  } catch (error) {
    console.error('Get token balance error:', error);
    throw error;
  }
};

// Format ether value
const formatEther = (value) => {
  return ethers.formatEther(value);
};

// Parse ether value
const parseEther = (value) => {
  return ethers.parseEther(value);
};

// Get token price
const getTokenPrice = async (contractAddress) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, provider);
    const price = await contract.getTokenPrice();
    return formatEther(price);
  } catch (error) {
    console.error('Get token price error:', error);
    throw error;
  }
};

// Get available supply
const getAvailableSupply = async (contractAddress) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, provider);
    const supply = await contract.getAvailableSupply();
    return ethers.utils.formatEther(supply);
  } catch (error) {
    console.error('Get available supply error:', error);
    throw error;
  }
};

// Distribute revenue to athlete
const distributeRevenue = async (contractAddress, athleteAddress, amount) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, wallet);
    
    const tx = await contract.distributeRevenue(
      athleteAddress,
      ethers.utils.parseEther(amount)
    );
    
    const receipt = await tx.wait();
    
    console.log(`Revenue distributed: ${amount} ETH, Transaction hash: ${receipt.transactionHash}`);
    return receipt.transactionHash;
  } catch (error) {
    console.error('Distribute revenue error:', error);
    throw error;
  }
};

// Get contract events
const getContractEvents = async (contractAddress, eventName, fromBlock = 0) => {
  try {
    const contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, provider);
    
    const filter = contract.filters[eventName]();
    const events = await contract.queryFilter(filter, fromBlock);
    
    return events.map(event => ({
      blockNumber: event.blockNumber,
      transactionHash: event.transactionHash,
      args: event.args
    }));
  } catch (error) {
    console.error('Get contract events error:', error);
    throw error;
  }
};

module.exports = {
  deployAthleteToken,
  buyTokens,
  sellTokens,
  getTokenBalance,
  getTokenPrice,
  getAvailableSupply,
  distributeRevenue,
  getContractEvents,
  provider,
  wallet,
  formatEther,
  parseEther
};
