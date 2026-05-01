// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable2Step.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Pausable.sol";

/**
 * @title AthleteToken
 * @dev ERC20 token for athlete tokenization platform
 * @notice This contract allows users to buy, sell, and trade athlete tokens
 */
contract AthleteToken is ERC20, Ownable2Step, ReentrancyGuard, Pausable {
    
    // State variables
    uint256 public constant TOKEN_PRICE = 0.01 ether; // 1 token = 0.01 ETH
    uint256 public constant MAX_SUPPLY = 1000000 * 10**18; // 1 million tokens
    uint256 public constant INITIAL_SUPPLY = 100000 * 10**18; // 100k tokens for initial sale
    
    // Revenue tracking
    uint256 public totalRevenue;
    mapping(address => uint256) public athleteRevenue;
    
    // Events
    event TokensPurchased(address indexed buyer, uint256 amount, uint256 paid);
    event TokensSold(address indexed seller, uint256 amount, uint256 received);
    event RevenueDistributed(address indexed athlete, uint256 amount);
    event TokenPriceUpdated(uint256 newPrice);
    
    // Errors
    error InsufficientPayment();
    error ExceedsMaxSupply();
    error InsufficientBalance();
    error ContractPaused();
    error InvalidAmount();
    
    constructor(
        string memory name,
        string memory symbol,
        address athlete
    ) ERC20(name, symbol) Ownable(msg.sender) {
        require(athlete != address(0), "Invalid athlete address");
        
        // Mint initial supply to contract for sale
        _mint(address(this), INITIAL_SUPPLY);
        
        // Set athlete for revenue sharing
        athleteRevenue[athlete] = 0;
    }
    
    /**
     * @dev Buy tokens with ETH
     * @param amount Number of tokens to buy
     */
    function buyTokens(uint256 amount) 
        external 
        payable 
        nonReentrant 
        whenNotPaused 
    {
        if (amount == 0) revert InvalidAmount();
        if (msg.value < TOKEN_PRICE * amount) revert InsufficientPayment();
        if (totalSupply() + amount > MAX_SUPPLY) revert ExceedsMaxSupply();
        
        uint256 refund = 0;
        if (msg.value > TOKEN_PRICE * amount) {
            refund = msg.value - (TOKEN_PRICE * amount);
        }
        
        // Transfer tokens from contract to buyer
        if (balanceOf(address(this)) < amount) {
            // Mint new tokens if contract doesn't have enough
            _mint(address(this), amount);
        }
        
        _transfer(address(this), msg.sender, amount);
        
        // Track revenue
        totalRevenue += (msg.value - refund);
        
        // Refund excess payment
        if (refund > 0) {
            payable(msg.sender).transfer(refund);
        }
        
        emit TokensPurchased(msg.sender, amount, msg.value - refund);
    }
    
    /**
     * @dev Sell tokens back to contract
     * @param amount Number of tokens to sell
     */
    function sellTokens(uint256 amount) 
        external 
        nonReentrant 
        whenNotPaused 
    {
        if (amount == 0) revert InvalidAmount();
        if (balanceOf(msg.sender) < amount) revert InsufficientBalance();
        if (address(this).balance < TOKEN_PRICE * amount) revert InsufficientBalance();
        
        // Transfer tokens from seller to contract
        _transfer(msg.sender, address(this), amount);
        
        // Transfer ETH to seller
        uint256 payout = TOKEN_PRICE * amount;
        payable(msg.sender).transfer(payout);
        
        emit TokensSold(msg.sender, amount, payout);
    }
    
    /**
     * @dev Distribute revenue to athlete
     * @param athlete Address of the athlete
     * @param amount Amount to distribute
     */
    function distributeRevenue(address athlete, uint256 amount) 
        external 
        onlyOwner 
        nonReentrant 
    {
        if (amount == 0) revert InvalidAmount();
        if (address(this).balance < amount) revert InsufficientBalance();
        
        athleteRevenue[athlete] += amount;
        payable(athlete).transfer(amount);
        
        emit RevenueDistributed(athlete, amount);
    }
    
    /**
     * @dev Get current token price
     * @return Current price in wei
     */
    function getTokenPrice() external view returns (uint256) {
        return TOKEN_PRICE;
    }
    
    /**
     * @dev Get available token supply in contract
     * @return Available tokens for purchase
     */
    function getAvailableSupply() external view returns (uint256) {
        return balanceOf(address(this));
    }
    
    /**
     * @dev Get user token balance
     * @param user Address to check
     * @return Token balance
     */
    function getUserBalance(address user) external view returns (uint256) {
        return balanceOf(user);
    }
    
    /**
     * @dev Pause contract (emergency only)
     */
    function pause() external onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Emergency withdraw function
     * @param amount Amount to withdraw
     */
    function emergencyWithdraw(uint256 amount) external onlyOwner {
        require(address(this).balance >= amount, "Insufficient contract balance");
        payable(owner()).transfer(amount);
    }
    
    /**
     * @dev Receive function to accept ETH
     */
    receive() external payable {}
    
    /**
     * @dev Fallback function
     */
    fallback() external payable {}
}
