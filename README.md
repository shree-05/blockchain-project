# 🏃‍♂️ Blockchain-based Athlete Tokenization Platform

A complete decentralized application (DApp) that allows athletes to tokenize themselves into digital assets (ERC-20 tokens) and enables fans/investors to buy, sell, and track these tokens.

## 🌟 Features

- **Athlete Registration**: Complete profile management with verification
- **Token Creation**: ERC-20 smart contracts for each athlete
- **Trading Platform**: Buy and sell athlete tokens seamlessly
- **Revenue Distribution**: Automated revenue sharing via smart contracts
- **Wallet Integration**: MetaMask support with Polygon Mumbai testnet
- **Dashboard**: Comprehensive analytics for athletes and investors
- **IPFS Storage**: Decentralized metadata and image storage

## 🛠 Tech Stack

### Frontend
- **React 19** with Vite
- **Tailwind CSS** for styling
- **Ethers.js** for blockchain interactions
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **Node.js + Express** REST API
- **Firebase Firestore** for data storage
- **JWT** for authentication
- **Multer** for file uploads
- **Joi** for validation

### Blockchain
- **Solidity** smart contracts
- **Hardhat** development framework
- **OpenZeppelin** contracts
- **Polygon Mumbai** testnet
- **IPFS (Pinata)** for decentralized storage

## 📁 Project Structure

```
athlete-tokenization/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context providers
│   │   ├── services/      # API and blockchain services
│   │   ├── hooks/         # Custom React hooks
│   │   └── utils/         # Utility functions
│   ├── public/
│   └── package.json
├── backend/                 # Express API server
│   ├── controllers/        # Route controllers
│   ├── models/           # Data models
│   ├── routes/           # API routes
│   ├── middleware/       # Express middleware
│   ├── utils/            # Utility functions
│   ├── config/           # Configuration files
│   └── package.json
├── blockchain/             # Smart contracts and deployment
│   ├── contracts/        # Solidity contracts
│   ├── scripts/          # Deployment scripts
│   ├── test/            # Contract tests
│   └── hardhat.config.js
├── docs/                 # Documentation
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- MetaMask browser extension
- Firebase project setup
- Pinata account for IPFS

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd athlete-tokenization
   ```

2. **Install dependencies**
   ```bash
   # Install blockchain dependencies
   cd blockchain
   npm install
   
   # Install backend dependencies
   cd ../backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   
   **Backend (.env)**:
   ```env
   PORT=3001
   NODE_ENV=development
   FIREBASE_PROJECT_ID=your_firebase_project_id
   FIREBASE_PRIVATE_KEY="your_private_key"
   FIREBASE_CLIENT_EMAIL=your_client_email
   POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
   PRIVATE_KEY=your_private_key
   PINATA_API_KEY=your_pinata_api_key
   PINATA_SECRET_KEY=your_pinata_secret_key
   JWT_SECRET=your_jwt_secret
   ```
   
   **Frontend (.env)**:
   ```env
   VITE_API_URL=http://localhost:3001/api
   VITE_POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
   VITE_PINATA_GATEWAY=https://gateway.pinata.cloud/ipfs/
   ```
   
   **Blockchain (.env)**:
   ```env
   POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
   PRIVATE_KEY=your_private_key
   POLYGONSCAN_API_KEY=your_polygonscan_api_key
   ```

4. **Setup MetaMask**
   - Install MetaMask browser extension
   - Add Polygon Mumbai testnet:
     - Network Name: Polygon Mumbai
     - RPC URL: https://rpc-mumbai.maticvigil.com
     - Chain ID: 80001
     - Currency Symbol: MATIC

5. **Get Test MATIC**
   - Visit [Mumbai Faucet](https://faucet.polygon.technology/)
   - Request test MATIC for your wallet

### Running the Application

1. **Deploy Smart Contracts**
   ```bash
   cd blockchain
   npm run compile
   npm run deploy -- --network polygon_mumbai
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001
   - API Health Check: http://localhost:3001/health

## 📖 Usage Guide

### For Athletes

1. **Register as Athlete**
   - Connect your MetaMask wallet
   - Navigate to "Create Token"
   - Fill in your profile information
   - Upload profile picture
   - Submit for verification

2. **Monitor Performance**
   - View your dashboard
   - Track token sales and revenue
   - Analyze investor engagement

### For Investors

1. **Browse Athletes**
   - Explore available athlete tokens
   - Review athlete profiles and performance
   - Check token prices and market data

2. **Invest in Tokens**
   - Select desired athlete
   - Choose investment amount
   - Confirm transaction in MetaMask

3. **Manage Portfolio**
   - View your token holdings
   - Track investment performance
   - Sell tokens when desired

## 🔧 Development

### Smart Contract Testing

```bash
cd blockchain
npm test
```

### API Testing

Use Postman or curl to test API endpoints:

```bash
# Health check
curl http://localhost:3001/health

# Get athletes
curl http://localhost:3001/api/athletes

# Register athlete (multipart form)
curl -X POST http://localhost:3001/api/athletes/register \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "walletAddress=0x..." \
  -F "sport=Basketball" \
  -F "bio=Professional basketball player" \
  -F "tokenSymbol=JDT"
```

### Frontend Development

```bash
cd frontend
npm run dev    # Development server
npm run build  # Production build
npm run preview # Preview production build
```

## 🚀 Deployment

### Backend Deployment (Render)

1. **Prepare for Production**
   ```bash
   cd backend
   npm run build
   ```

2. **Deploy to Render**
   - Connect GitHub repository to Render
   - Set environment variables in Render dashboard
   - Deploy automatically on push to main branch

### Frontend Deployment (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel --prod
   ```

### Smart Contract Deployment

1. **Compile Contracts**
   ```bash
   cd blockchain
   npm run compile
   ```

2. **Deploy to Mumbai Testnet**
   ```bash
   npm run deploy -- --network polygon_mumbai
   ```

3. **Verify Contracts**
   ```bash
   npx hardhat verify --network polygon_mumbai <CONTRACT_ADDRESS> "Constructor Arg 1" "Constructor Arg 2"
   ```

## 🔐 Security Features

- **Smart Contract Security**: OpenZeppelin libraries, ReentrancyGuard, Ownable
- **Input Validation**: Joi schemas for all API inputs
- **Rate Limiting**: Express rate limiter for API protection
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Environment Variables**: Sensitive data stored securely

## 🧪 Testing

### Smart Contract Tests
```bash
cd blockchain
npm test
```

### Backend API Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📊 API Endpoints

### Athletes
- `POST /api/athletes/register` - Register new athlete
- `GET /api/athletes` - Get all athletes
- `GET /api/athletes/:id` - Get athlete by ID
- `GET /api/athletes/wallet/:address` - Get athlete by wallet
- `PUT /api/athletes/:id` - Update athlete
- `PUT /api/athletes/:id/revenue` - Update revenue
- `PUT /api/athletes/:id/verify` - Verify athlete

### Users
- `POST /api/users/get-or-create` - Get or create user
- `GET /api/users/wallet/:address` - Get user by wallet
- `POST /api/users/invest` - Invest in tokens
- `POST /api/users/sell` - Sell tokens
- `GET /api/users/portfolio/:address` - Get portfolio
- `GET /api/users/history/:address` - Get investment history

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [FAQ](docs/FAQ.md)
2. Search existing [Issues](../../issues)
3. Create a new [Issue](../../issues/new)

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Multi-chain support
- [ ] Governance token
- [ ] Staking mechanism
- [ ] NFT integration
- [ ] Social features

## 📸 Screenshots

*Add screenshots of the application here*

---

**Built with ❤️ for the future of sports tokenization**
