const axios = require('axios');
const FormData = require('form-data');

// Test form submission
const testForm = async () => {
  try {
    const formData = new FormData();
    formData.append('name', 'Test Athlete');
    formData.append('email', 'test@example.com');
    formData.append('walletAddress', '0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45');
    formData.append('sport', 'Basketball');
    formData.append('bio', 'This is a test athlete biography with enough characters to pass validation');
    formData.append('tokenSymbol', 'TST');
    formData.append('tokenPrice', '0.01');

    console.log('Sending form data...');
    
    const response = await axios.post('http://localhost:3001/api/athletes/register', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    console.log('Response:', response.data);
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
};

testForm();
