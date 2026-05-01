const { db } = require('../config/firebase');

class User {
  constructor(data) {
    this.id = data.id;
    this.walletAddress = data.walletAddress;
    this.email = data.email;
    this.name = data.name;
    this.investments = data.investments || [];
    this.totalInvested = data.totalInvested || '0';
    this.totalEarned = data.totalEarned || '0';
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  // Create new user
  static async create(userData) {
    try {
      const docRef = await db.collection('users').add({
        ...userData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      return { id: docRef.id, ...userData };
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  // Get user by ID
  static async findById(id) {
    try {
      const doc = await db.collection('users').doc(id).get();
      
      if (!doc.exists) {
        return null;
      }
      
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      throw new Error(`Error finding user: ${error.message}`);
    }
  }

  // Get user by wallet address
  static async findByWalletAddress(walletAddress) {
    try {
      const snapshot = await db.collection('users')
        .where('walletAddress', '==', walletAddress.toLowerCase())
        .get();
      
      if (snapshot.empty) {
        return null;
      }
      
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      throw new Error(`Error finding user by wallet: ${error.message}`);
    }
  }

  // Get or create user by wallet address
  static async findOrCreate(walletAddress, userData = {}) {
    try {
      let user = await this.findByWalletAddress(walletAddress);
      
      if (!user) {
        user = await this.create({
          walletAddress: walletAddress.toLowerCase(),
          ...userData
        });
      }
      
      return user;
    } catch (error) {
      throw new Error(`Error finding or creating user: ${error.message}`);
    }
  }

  // Update user
  static async update(id, updateData) {
    try {
      await db.collection('users').doc(id).update({
        ...updateData,
        updatedAt: new Date()
      });
      
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }

  // Add investment
  static async addInvestment(userId, investment) {
    try {
      const user = await this.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      const investments = user.investments || [];
      investments.push({
        ...investment,
        timestamp: new Date().toISOString()
      });
      
      const totalInvested = (parseFloat(user.totalInvested || 0) + parseFloat(investment.amount)).toString();
      
      await db.collection('users').doc(userId).update({
        investments,
        totalInvested,
        updatedAt: new Date()
      });
      
      return await this.findById(userId);
    } catch (error) {
      throw new Error(`Error adding investment: ${error.message}`);
    }
  }

  // Get user investments
  static async getInvestments(userId) {
    try {
      const user = await this.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      return user.investments || [];
    } catch (error) {
      throw new Error(`Error getting investments: ${error.message}`);
    }
  }

  // Update user earnings
  static async updateEarnings(userId, amount) {
    try {
      const user = await this.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      const newTotalEarned = (parseFloat(user.totalEarned || 0) + parseFloat(amount)).toString();
      
      await db.collection('users').doc(userId).update({
        totalEarned: newTotalEarned,
        updatedAt: new Date()
      });
      
      return { ...user, totalEarned: newTotalEarned };
    } catch (error) {
      throw new Error(`Error updating earnings: ${error.message}`);
    }
  }

  // Get portfolio summary
  static async getPortfolioSummary(userId) {
    try {
      const user = await this.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      const investments = user.investments || [];
      const portfolio = {};
      
      investments.forEach(investment => {
        if (!portfolio[investment.tokenSymbol]) {
          portfolio[investment.tokenSymbol] = {
            tokenSymbol: investment.tokenSymbol,
            athleteName: investment.athleteName,
            totalAmount: 0,
            totalValue: 0,
            transactions: []
          };
        }
        
        portfolio[investment.tokenSymbol].totalAmount += parseFloat(investment.amount);
        portfolio[investment.tokenSymbol].totalValue += parseFloat(investment.value);
        portfolio[investment.tokenSymbol].transactions.push(investment);
      });
      
      return Object.values(portfolio);
    } catch (error) {
      throw new Error(`Error getting portfolio summary: ${error.message}`);
    }
  }
}

module.exports = User;
