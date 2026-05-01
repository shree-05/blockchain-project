const FormData = require('form-data');
const axios = require('axios');

// Pinata API configuration
const PINATA_API_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET_KEY = process.env.PINATA_SECRET_KEY;
const PINATA_BASE_URL = 'https://api.pinata.cloud';

// Upload file to IPFS via Pinata
const uploadToIPFS = async (fileBuffer, fileName) => {
  try {
    const formData = new FormData();
    formData.append('file', fileBuffer, {
      filename: fileName,
      contentType: 'application/octet-stream'
    });

    const response = await axios.post(
      `${PINATA_BASE_URL}/pinning/pinFileToIPFS`,
      formData,
      {
        maxBodyLength: Infinity,
        headers: {
          'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
          'pinata_api_key': PINATA_API_KEY,
          'pinata_secret_api_key': PINATA_SECRET_KEY,
        },
      }
    );
    
    console.log(`File uploaded to IPFS: ${response.data.IpfsHash}`);
    return response.data.IpfsHash;
  } catch (error) {
    console.error('IPFS upload error:', error);
    throw new Error('Failed to upload file to IPFS');
  }
};

// Upload JSON metadata to IPFS
const uploadMetadataToIPFS = async (metadata) => {
  try {
    const formData = new FormData();
    formData.append('pinataMetadata', JSON.stringify(metadata));
    formData.append('pinataOptions', JSON.stringify({
      cidVersion: 0
    }));

    const response = await axios.post(
      `${PINATA_BASE_URL}/pinning/pinJSONToIPFS`,
      formData,
      {
        maxBodyLength: Infinity,
        headers: {
          'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
          'pinata_api_key': PINATA_API_KEY,
          'pinata_secret_api_key': PINATA_SECRET_KEY,
        },
      }
    );
    
    console.log(`Metadata uploaded to IPFS: ${response.data.IpfsHash}`);
    return response.data.IpfsHash;
  } catch (error) {
    console.error('IPFS metadata upload error:', error);
    throw new Error('Failed to upload metadata to IPFS');
  }
};

// Create athlete metadata
const createAthleteMetadata = (athlete) => {
  return {
    name: athlete.name,
    description: athlete.bio,
    image: athlete.imageUrl,
    attributes: [
      {
        trait_type: "Sport",
        value: athlete.sport
      },
      {
        trait_type: "Token Symbol",
        value: athlete.tokenSymbol
      },
      {
        trait_type: "Verified",
        value: athlete.isVerified
      },
      {
        trait_type: "Total Revenue",
        value: athlete.totalRevenue
      }
    ],
    external_url: `https://athlete-tokenization.com/athlete/${athlete.id}`,
    created_at: athlete.createdAt,
    updated_at: athlete.updatedAt
  };
};

// Get file from IPFS
const getFromIPFS = async (hash) => {
  try {
    const url = `https://gateway.pinata.cloud/ipfs/${hash}`;
    const response = await axios.get(url);
    
    if (!response.data) {
      throw new Error('Failed to fetch from IPFS');
    }
    
    return response.data;
  } catch (error) {
    console.error('IPFS fetch error:', error);
    throw new Error('Failed to fetch file from IPFS');
  }
};

// Unpin file from IPFS
const unpinFromIPFS = async (hash) => {
  try {
    await axios.delete(
      `${PINATA_BASE_URL}/pinning/unpin/${hash}`,
      {
        headers: {
          'pinata_api_key': PINATA_API_KEY,
          'pinata_secret_api_key': PINATA_SECRET_KEY,
        },
      }
    );
    
    console.log(`File unpinned from IPFS: ${hash}`);
    return true;
  } catch (error) {
    console.error('IPFS unpin error:', error);
    throw new Error('Failed to unpin file from IPFS');
  }
};

// List pinned files
const listPinnedFiles = async () => {
  try {
    const response = await axios.get(
      `${PINATA_BASE_URL}/data/pinList`,
      {
        headers: {
          'pinata_api_key': PINATA_API_KEY,
          'pinata_secret_api_key': PINATA_SECRET_KEY,
        },
        params: {
          status: 'pinned',
          pageLimit: 100,
          includeCount: true
        }
      }
    );
    
    return response.data.rows;
  } catch (error) {
    console.error('IPFS list error:', error);
    throw new Error('Failed to list pinned files');
  }
};

module.exports = {
  uploadToIPFS,
  uploadMetadataToIPFS,
  createAthleteMetadata,
  getFromIPFS,
  unpinFromIPFS,
  listPinnedFiles
};
