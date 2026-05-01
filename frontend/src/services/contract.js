import { ethers } from 'ethers';

// AthleteToken ABI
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

export class AthleteTokenContract {
  constructor(contractAddress, signerOrProvider) {
    this.contract = new ethers.Contract(contractAddress, ATHLETE_TOKEN_ABI, signerOrProvider);
    this.address = contractAddress;
  }

  // Buy tokens from the contract
  async buyTokens(amount, ethAmount) {
    try {
      const tokenPrice = await this.contract.getTokenPrice();
      const requiredEth = tokenPrice.mul(amount);
      
      const tx = await this.contract.buyTokens(amount, {
        value: requiredEth
      });
      
      const receipt = await tx.wait();
      return {
        success: true,
        transactionHash: receipt.transactionHash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString()
      };
    } catch (error) {
      console.error('Error buying tokens:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Sell tokens to the contract
  async sellTokens(amount) {
    try {
      const tx = await this.contract.sellTokens(amount);
      const receipt = await tx.wait();
      
      return {
        success: true,
        transactionHash: receipt.transactionHash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString()
      };
    } catch (error) {
      console.error('Error selling tokens:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Get token balance for an address
  async getBalance(address) {
    try {
      const balance = await this.contract.balanceOf(address);
      return ethers.utils.formatEther(balance);
    } catch (error) {
      console.error('Error getting balance:', error);
      throw error;
    }
  }

  // Get current token price
  async getTokenPrice() {
    try {
      const price = await this.contract.getTokenPrice();
      return ethers.utils.formatEther(price);
    } catch (error) {
      console.error('Error getting token price:', error);
      throw error;
    }
  }

  // Get available supply
  async getAvailableSupply() {
    try {
      const supply = await this.contract.getAvailableSupply();
      return ethers.utils.formatEther(supply);
    } catch (error) {
      console.error('Error getting available supply:', error);
      throw error;
    }
  }

  // Get user's token balance
  async getUserBalance(userAddress) {
    try {
      const balance = await this.contract.getUserBalance(userAddress);
      return ethers.utils.formatEther(balance);
    } catch (error) {
      console.error('Error getting user balance:', error);
      throw error;
    }
  }

  // Listen to token purchase events
  onTokensPurchased(callback) {
    this.contract.on('TokensPurchased', (buyer, amount, paid, event) => {
      callback({
        buyer,
        amount: ethers.utils.formatEther(amount),
        paid: ethers.utils.formatEther(paid),
        transactionHash: event.transactionHash,
        blockNumber: event.blockNumber
      });
    });
  }

  // Listen to token sale events
  onTokensSold(callback) {
    this.contract.on('TokensSold', (seller, amount, received, event) => {
      callback({
        seller,
        amount: ethers.utils.formatEther(amount),
        received: ethers.utils.formatEther(received),
        transactionHash: event.transactionHash,
        blockNumber: event.blockNumber
      });
    });
  }

  // Remove all event listeners
  removeAllListeners() {
    this.contract.removeAllListeners();
  }
}

// Create contract instance
export const createContractInstance = (contractAddress, signerOrProvider) => {
  return new AthleteTokenContract(contractAddress, signerOrProvider);
};

// Format ether value
export const formatEther = (value) => {
  return ethers.utils.formatEther(value);
};

// Parse ether value
export const parseEther = (value) => {
  return ethers.utils.parseEther(value);
};

// Format address
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

// Validate address
export const isValidAddress = (address) => {
  return ethers.utils.isAddress(address);
};
