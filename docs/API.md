# 📚 API Documentation

Complete API reference for the Athlete Tokenization Platform backend.

## 🔗 Base URL

```
Development: http://localhost:3001/api
Production: https://your-domain.onrender.com/api
```

## 🧰 Authentication

Currently using wallet-based authentication. Include wallet address in requests where required.

## 📊 Response Format

All responses follow this format:

```json
{
  "success": true,
  "data": {},
  "message": "Operation successful",
  "error": null
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## 🏃‍♂️ Athlete Endpoints

### Register New Athlete

**POST** `/athletes/register`

Register a new athlete and create their token.

**Request Body (multipart/form-data):**
```
name: string (required, 2-100 chars)
email: string (required, valid email)
walletAddress: string (required, 0x... format)
sport: string (required, 2-50 chars)
bio: string (required, 10-500 chars)
tokenSymbol: string (required, 2-6 uppercase letters)
image: file (optional, max 5MB, image/*)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "athlete_id",
    "name": "John Doe",
    "email": "john@example.com",
    "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
    "sport": "Basketball",
    "bio": "Professional basketball player...",
    "imageUrl": "https://gateway.pinata.cloud/ipfs/QmHash",
    "tokenSymbol": "JDT",
    "tokenContractAddress": "0x...",
    "totalRevenue": "0",
    "tokenPrice": "0.01",
    "isVerified": false,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Athletes

**GET** `/athletes`

Retrieve a list of all athletes with pagination.

**Query Parameters:**
```
limit: number (optional, default: 20, max: 100)
offset: number (optional, default: 0)
search: string (optional, search by name)
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "athlete_id",
      "name": "John Doe",
      "sport": "Basketball",
      "tokenSymbol": "JDT",
      "tokenPrice": "0.01",
      "totalRevenue": "150.5",
      "isVerified": true,
      "imageUrl": "https://gateway.pinata.cloud/ipfs/QmHash"
    }
  ],
  "count": 1
}
```

### Get Athlete by ID

**GET** `/athletes/:id`

Retrieve detailed information about a specific athlete.

**Path Parameters:**
```
id: string (required)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "athlete_id",
    "name": "John Doe",
    "email": "john@example.com",
    "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
    "sport": "Basketball",
    "bio": "Professional basketball player...",
    "imageUrl": "https://gateway.pinata.cloud/ipfs/QmHash",
    "tokenContractAddress": "0x...",
    "tokenSymbol": "JDT",
    "totalRevenue": "150.5",
    "tokenPrice": "0.01",
    "isVerified": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get Athlete by Wallet Address

**GET** `/athletes/wallet/:walletAddress`

Retrieve athlete information using their wallet address.

**Path Parameters:**
```
walletAddress: string (required, 0x... format)
```

**Response:** Same as Get Athlete by ID

### Update Athlete

**PUT** `/athletes/:id`

Update athlete profile information.

**Path Parameters:**
```
id: string (required)
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "sport": "Football",
  "bio": "Updated bio...",
  "tokenPrice": "0.02"
}
```

**Response:** Updated athlete object

### Update Athlete Revenue

**PUT** `/athletes/:id/revenue`

Add revenue to an athlete's total.

**Path Parameters:**
```
id: string (required)
```

**Request Body:**
```json
{
  "amount": "100.5"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Revenue updated successfully",
  "data": {
    "id": "athlete_id",
    "totalRevenue": "250.5",
    // ... other athlete fields
  }
}
```

### Verify Athlete

**PUT** `/athletes/:id/verify`

Mark an athlete as verified (admin only).

**Path Parameters:**
```
id: string (required)
```

**Response:**
```json
{
  "success": true,
  "message": "Athlete verified successfully",
  "data": {
    "id": "athlete_id",
    "isVerified": true,
    // ... other athlete fields
  }
}
```

## 👤 User Endpoints

### Get or Create User

**POST** `/users/get-or-create`

Retrieve existing user or create new one based on wallet address.

**Request Body:**
```json
{
  "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
    "email": null,
    "name": null,
    "investments": [],
    "totalInvested": "0",
    "totalEarned": "0",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get User by Wallet

**GET** `/users/wallet/:walletAddress`

Retrieve user information using their wallet address.

**Path Parameters:**
```
walletAddress: string (required, 0x... format)
```

**Response:** Same as Get or Create User

### Invest in Tokens

**POST** `/users/invest`

Purchase athlete tokens.

**Request Body:**
```json
{
  "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
  "athleteId": "athlete_id",
  "tokenAmount": 100,
  "ethAmount": "1.0"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Investment successful",
  "data": {
    "transactionHash": "0x...",
    "investment": {
      "athleteId": "athlete_id",
      "athleteName": "John Doe",
      "tokenSymbol": "JDT",
      "tokenAmount": "100",
      "ethAmount": "1.0",
      "value": "1.0",
      "transactionHash": "0x...",
      "type": "buy",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Sell Tokens

**POST** `/users/sell`

Sell athlete tokens back to the contract.

**Request Body:**
```json
{
  "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
  "athleteId": "athlete_id",
  "tokenAmount": 50
}
```

**Response:**
```json
{
  "success": true,
  "message": "Tokens sold successfully",
  "data": {
    "transactionHash": "0x...",
    "investment": {
      "athleteId": "athlete_id",
      "athleteName": "John Doe",
      "tokenSymbol": "JDT",
      "tokenAmount": "-50",
      "ethAmount": "0.5",
      "value": "0.5",
      "transactionHash": "0x...",
      "type": "sell",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### Get Portfolio

**GET** `/users/portfolio/:walletAddress`

Retrieve user's complete portfolio summary.

**Path Parameters:**
```
walletAddress: string (required, 0x... format)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
      "totalInvested": "1.5",
      "totalEarned": "0.5"
    },
    "portfolio": [
      {
        "tokenSymbol": "JDT",
        "athleteName": "John Doe",
        "totalAmount": 50,
        "totalValue": "0.5",
        "transactions": [
          {
            "athleteId": "athlete_id",
            "tokenAmount": "100",
            "ethAmount": "1.0",
            "type": "buy",
            "timestamp": "2024-01-01T00:00:00.000Z"
          }
        ]
      }
    ]
  }
}
```

### Get Investment History

**GET** `/users/history/:walletAddress`

Retrieve user's complete investment history.

**Path Parameters:**
```
walletAddress: string (required, 0x... format)
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "athleteId": "athlete_id",
      "athleteName": "John Doe",
      "tokenSymbol": "JDT",
      "tokenAmount": "100",
      "ethAmount": "1.0",
      "value": "1.0",
      "transactionHash": "0x...",
      "type": "buy",
      "timestamp": "2024-01-01T00:00:00.000Z"
    },
    {
      "athleteId": "athlete_id",
      "athleteName": "John Doe",
      "tokenSymbol": "JDT",
      "tokenAmount": "-50",
      "ethAmount": "0.5",
      "value": "0.5",
      "transactionHash": "0x...",
      "type": "sell",
      "timestamp": "2024-01-01T01:00:00.000Z"
    }
  ]
}
```

## 🏥 Health Check

### Health Status

**GET** `/health`

Check API server health status.

**Response:**
```json
{
  "success": true,
  "message": "Athlete Tokenization API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

## 🚨 Error Codes

| Status Code | Description | Example |
|-------------|-------------|----------|
| 200 | Success | Request completed successfully |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input data |
| 401 | Unauthorized | Authentication required |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error occurred |

## 🔄 Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`
- **Retry-After**: Included when rate limited

## 🧪 Testing with Postman

### Import Collection

1. Download Postman collection
2. Import into Postman
3. Set environment variables:
   - `baseUrl`: `http://localhost:3001/api`
   - `walletAddress`: Your test wallet address

### Sample Requests

**Register Athlete:**
```bash
curl -X POST http://localhost:3001/api/athletes/register \
  -H "Content-Type: multipart/form-data" \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "walletAddress=0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45" \
  -F "sport=Basketball" \
  -F "bio=Professional basketball player" \
  -F "tokenSymbol=JDT"
```

**Get Athletes:**
```bash
curl http://localhost:3001/api/athletes?limit=10&offset=0
```

**Invest in Tokens:**
```bash
curl -X POST http://localhost:3001/api/users/invest \
  -H "Content-Type: application/json" \
  -d '{
    "walletAddress": "0x742d35Cc6634C0532925a3b8D4C9db96C4b4Db45",
    "athleteId": "athlete_id",
    "tokenAmount": 100,
    "ethAmount": "1.0"
  }'
```

## 🔒 Security Headers

All API responses include security headers:
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

## 📝 Changelog

### v1.0.0
- Initial API release
- Athlete registration and management
- User investment tracking
- Portfolio management
- Health checks

---

**For support, contact the development team or create an issue on GitHub.**
