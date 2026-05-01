const { db } = require('../config/firebase');

class Athlete {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.walletAddress = data.walletAddress;
    this.sport = data.sport;
    this.bio = data.bio;
    this.imageUrl = data.imageUrl;
    this.tokenContractAddress = data.tokenContractAddress;
    this.tokenSymbol = data.tokenSymbol;
    this.totalRevenue = data.totalRevenue || 0;
    this.tokenPrice = data.tokenPrice || '0.01';
    this.isVerified = data.isVerified || false;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  // Create new athlete
  static async create(athleteData) {
    try {
      const docRef = await db.collection('athletes').add({
        ...athleteData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      return { id: docRef.id, ...athleteData };
    } catch (error) {
      throw new Error(`Error creating athlete: ${error.message}`);
    }
  }

  // Get athlete by ID
  static async findById(id) {
    try {
      const doc = await db.collection('athletes').doc(id).get();
      
      if (!doc.exists) {
        return null;
      }
      
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      throw new Error(`Error finding athlete: ${error.message}`);
    }
  }

  // Get athlete by wallet address
  static async findByWalletAddress(walletAddress) {
    try {
      const snapshot = await db.collection('athletes')
        .where('walletAddress', '==', walletAddress.toLowerCase())
        .get();
      
      if (snapshot.empty) {
        return null;
      }
      
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    } catch (error) {
      throw new Error(`Error finding athlete by wallet: ${error.message}`);
    }
  }

  // Get all athletes
  static async findAll(limit = 50, offset = 0) {
    try {
      const snapshot = await db.collection('athletes')
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .offset(offset)
        .get();
      
      const athletes = [];
      snapshot.forEach(doc => {
        athletes.push({ id: doc.id, ...doc.data() });
      });
      
      return athletes;
    } catch (error) {
      throw new Error(`Error finding athletes: ${error.message}`);
    }
  }

  // Update athlete
  static async update(id, updateData) {
    try {
      await db.collection('athletes').doc(id).update({
        ...updateData,
        updatedAt: new Date()
      });
      
      return await this.findById(id);
    } catch (error) {
      throw new Error(`Error updating athlete: ${error.message}`);
    }
  }

  // Update athlete revenue
  static async updateRevenue(id, amount) {
    try {
      const athlete = await this.findById(id);
      if (!athlete) {
        throw new Error('Athlete not found');
      }
      
      const newTotalRevenue = parseFloat(athlete.totalRevenue || 0) + parseFloat(amount);
      
      await db.collection('athletes').doc(id).update({
        totalRevenue: newTotalRevenue.toString(),
        updatedAt: new Date()
      });
      
      return { ...athlete, totalRevenue: newTotalRevenue.toString() };
    } catch (error) {
      throw new Error(`Error updating revenue: ${error.message}`);
    }
  }

  // Delete athlete
  static async delete(id) {
    try {
      await db.collection('athletes').doc(id).delete();
      return true;
    } catch (error) {
      throw new Error(`Error deleting athlete: ${error.message}`);
    }
  }

  // Search athletes
  static async search(query, limit = 20) {
    try {
      const snapshot = await db.collection('athletes')
        .where('name', '>=', query)
        .where('name', '<=', query + '\uf8ff')
        .limit(limit)
        .get();
      
      const athletes = [];
      snapshot.forEach(doc => {
        athletes.push({ id: doc.id, ...doc.data() });
      });
      
      return athletes;
    } catch (error) {
      throw new Error(`Error searching athletes: ${error.message}`);
    }
  }
}

module.exports = Athlete;
