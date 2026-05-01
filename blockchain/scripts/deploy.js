const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying AthleteToken contracts...");
  
  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await deployer.getBalance()).toString());
  
  // Deploy sample athlete tokens
  const athletes = [
    { name: "John Doe Token", symbol: "JDT", athlete: "0x70997970C51812dc3A010C7d01b50e0d17dc79C8" },
    { name: "Jane Smith Token", symbol: "JST", athlete: "0x3C44CdDdB6a900fa2b585dd299e03d12F4A1A18a" },
    { name: "Mike Johnson Token", symbol: "MJT", athlete: "0x90F79bf6EB2c4f870365E785982E1f101E93b906" }
  ];
  
  const deployedContracts = [];
  
  for (const athleteData of athletes) {
    const AthleteToken = await ethers.getContractFactory("AthleteToken");
    const athleteToken = await AthleteToken.deploy(
      athleteData.name,
      athleteData.symbol,
      athleteData.athlete
    );
    
    await athleteToken.deployed();
    
    console.log(`${athleteData.name} deployed to:`, athleteToken.address);
    console.log(`Transaction hash: ${athleteToken.deployTransaction.hash}`);
    
    deployedContracts.push({
      name: athleteData.name,
      symbol: athleteData.symbol,
      address: athleteToken.address,
      athlete: athleteData.athlete
    });
    
    // Verify deployment
    const owner = await athleteToken.owner();
    console.log(`Contract owner: ${owner}`);
    const totalSupply = await athleteToken.totalSupply();
    console.log(`Total supply: ${ethers.utils.formatEther(totalSupply)} tokens`);
    console.log("---");
  }
  
  // Save deployed addresses to file
  const fs = require("fs");
  const deploymentInfo = {
    network: hre.network.name,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: deployedContracts
  };
  
  fs.writeFileSync(
    `deployments/${hre.network.name}.json`,
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log("Deployment completed!");
  console.log("Deployment info saved to deployments/", hre.network.name, ".json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
