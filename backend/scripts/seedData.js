require('dotenv').config();
const admin = require('firebase-admin');
const Athlete = require('../models/Athlete');

// Sample athletes data
const sampleAthletes = [
  {
    name: "Michael Jordan",
    email: "mj@example.com",
    walletAddress: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
    sport: "Basketball",
    bio: "Legendary basketball player, 6-time NBA champion, considered the greatest of all time.",
    tokenSymbol: "MJT",
    tokenPrice: "0.01"
  },
  {
    name: "LeBron James",
    email: "lebron@example.com",
    walletAddress: "0x8ba1f109551bD432803012645Hac136c",
    sport: "Basketball",
    bio: "4-time NBA champion, current superstar, all-time scoring leader.",
    tokenSymbol: "LJT",
    tokenPrice: "0.015"
  },
  {
    name: "Cristiano Ronaldo",
    email: "cr7@example.com",
    walletAddress: "0x1234567890123456789012345678901234567890",
    sport: "Football",
    bio: "5-time Ballon d'Or winner, all-time leading goalscorer in football history.",
    tokenSymbol: "CRT",
    tokenPrice: "0.02"
  },
  {
    name: "Serena Williams",
    email: "serena@example.com",
    walletAddress: "0xabcdef1234567890abcdef1234567890abcdef12",
    sport: "Tennis",
    bio: "23-time Grand Slam champion, considered greatest female tennis player of all time.",
    tokenSymbol: "SWT",
    tokenPrice: "0.012"
  },
  {
    name: "Usain Bolt",
    email: "bolt@example.com",
    walletAddress: "0x9876543210987654321098765432109876543210",
    sport: "Track & Field",
    bio: "8-time Olympic gold medalist, world record holder in 100m and 200m sprints.",
    tokenSymbol: "UBT",
    tokenPrice: "0.008"
  }
];

// Seed function
async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Add each athlete
    for (const athleteData of sampleAthletes) {
      const athlete = await Athlete.create(athleteData);
      console.log(`✅ Added athlete: ${athleteData.name} (ID: ${athlete.id})`);
    }
    
    console.log('🎉 Database seeded successfully!');
    console.log(`📊 Added ${sampleAthletes.length} athletes to the database`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed
seedDatabase();
