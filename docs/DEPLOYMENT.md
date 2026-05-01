# 🚀 Deployment Guide

This guide provides step-by-step instructions for deploying the Athlete Tokenization Platform to production.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Smart Contract Deployment](#smart-contract-deployment)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Environment Configuration](#environment-configuration)
6. [Domain Setup](#domain-setup)
7. [Monitoring & Maintenance](#monitoring--maintenance)

## ✅ Prerequisites

### Required Accounts
- **Firebase**: For database and authentication
- **Pinata**: For IPFS file storage
- **PolygonScan**: For contract verification
- **Render**: For backend hosting (or alternative)
- **Vercel**: For frontend hosting (or alternative)
- **Domain**: Custom domain (optional)

### Required Tools
- Node.js 18+
- Git
- MetaMask
- Text editor (VS Code recommended)

## 🔗 Smart Contract Deployment

### 1. Prepare Contracts

```bash
cd blockchain
npm install
```

### 2. Configure Environment

Create `.env` file:
```env
POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your_private_key_here
POLYGONSCAN_API_KEY=your_polygonscan_api_key
```

### 3. Compile Contracts

```bash
npm run compile
```

### 4. Deploy to Testnet

```bash
npm run deploy -- --network polygon_mumbai
```

### 5. Verify Contracts

```bash
npx hardhat verify --network polygon_mumbai <CONTRACT_ADDRESS> "Token Name" "SYMBOL" "0xATHLETE_ADDRESS"
```

### 6. Deploy to Mainnet (Production)

Update `hardhat.config.js` with mainnet configuration:
```javascript
polygon_main: {
  url: "https://polygon-rpc.com",
  accounts: [process.env.PRIVATE_KEY],
  chainId: 137
}
```

Deploy:
```bash
npm run deploy -- --network polygon_main
```

## 🖥️ Backend Deployment (Render)

### 1. Prepare Repository

Ensure your code is pushed to GitHub with the `.env.example` files included.

### 2. Setup Render Account

1. Go to [render.com](https://render.com)
2. Sign up and connect your GitHub account
3. Click "New" → "Web Service"

### 3. Configure Service

**Basic Settings:**
- Name: `athlete-tokenization-api`
- Environment: `Node`
- Region: Choose nearest region
- Branch: `main`
- Root Directory: `backend`
- Runtime: `Node 18`

**Build Command:**
```bash
npm install
```

**Start Command:**
```bash
npm start
```

### 4. Environment Variables

Add these in Render dashboard:
```env
NODE_ENV=production
PORT=3001
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="your_private_key"
FIREBASE_CLIENT_EMAIL=your_client_email
POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your_private_key
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_KEY=your_pinata_secret_key
JWT_SECRET=your_jwt_secret
```

### 5. Deploy

Click "Create Web Service" and wait for deployment.

## 🌐 Frontend Deployment (Vercel)

### 1. Install Vercel CLI

```bash
npm i -g vercel
```

### 2. Login to Vercel

```bash
vercel login
```

### 3. Configure Project

```bash
cd frontend
vercel
```

Follow the prompts:
- Link to existing project? No
- Project name: `athlete-tokenization-frontend`
- Directory: `./`
- Override settings? Yes

### 4. Environment Variables

Add in Vercel dashboard or via CLI:
```bash
vercel env add VITE_API_URL production
vercel env add VITE_POLYGON_MUMBAI_RPC_URL production
vercel env add VITE_PINATA_GATEWAY production
```

### 5. Deploy

```bash
vercel --prod
```

## 🔧 Environment Configuration

### Production Environment Variables

**Backend (.env):**
```env
NODE_ENV=production
PORT=3001
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_client_email@your_project_id.iam.gserviceaccount.com
POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your_private_key
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_KEY=your_pinata_secret_key
JWT_SECRET=your_jwt_secret
```

**Frontend (.env):**
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_POLYGON_MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
VITE_PINATA_GATEWAY=https://gateway.pinata.cloud/ipfs/
```

### Security Considerations

1. **Never commit `.env` files** to version control
2. **Use strong secrets** for JWT and private keys
3. **Enable HTTPS** in production
4. **Set up CORS** properly for your domain
5. **Use environment-specific** configurations

## 🌍 Domain Setup

### Custom Domain for Frontend (Vercel)

1. Go to Vercel project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Configure DNS records as instructed

### Custom Domain for Backend (Render)

1. Go to Render service dashboard
2. Click "Custom Domains"
3. Add your custom domain
4. Configure DNS records:
   ```
   Type: A
   Name: api
   Value: your-render-service-ip
   ```

## 📊 Monitoring & Maintenance

### Health Checks

Add health check endpoint monitoring:
- **Uptime Robot**: Monitor API health
- **Vercel Analytics**: Monitor frontend performance
- **Render Metrics**: Monitor backend performance

### Log Management

**Backend Logging:**
```javascript
// Add to server.js
const morgan = require('morgan');
app.use(morgan('combined'));
```

**Error Tracking:**
- Consider Sentry for error monitoring
- Set up alerts for critical errors

### Backup Strategy

**Firebase:**
- Enable automatic backups
- Export data regularly

**IPFS:**
- Pin important files permanently
- Maintain local backups

## 🔒 Security Best Practices

### Backend Security

1. **Rate Limiting**: Already configured
2. **Input Validation**: Joi schemas implemented
3. **CORS**: Properly configured
4. **HTTPS**: Enabled by default on Render/Vercel
5. **Environment Variables**: Securely stored

### Smart Contract Security

1. **Audited Contracts**: Using OpenZeppelin
2. **Test Thoroughly**: Comprehensive test suite
3. **Verify on Etherscan**: Transparency
4. **Upgrade Pattern**: Consider for future updates

### Frontend Security

1. **MetaMask Security**: User-controlled
2. **HTTPS**: Enforced
3. **Content Security Policy**: Consider adding
4. **Dependency Updates**: Regular updates

## 🚀 Performance Optimization

### Backend Optimization

1. **Database Indexing**: Firebase automatically indexes
2. **Caching**: Consider Redis for frequent queries
3. **CDN**: For static assets
4. **Compression**: Enable gzip

### Frontend Optimization

1. **Code Splitting**: Vite automatically handles
2. **Image Optimization**: Use WebP format
3. **Lazy Loading**: Implement for large lists
4. **Bundle Analysis**: Regular checks

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Render
        run: curl $RENDER_DEPLOY_HOOK

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        run: vercel --prod --token $VERCEL_TOKEN
```

## 📱 Mobile Optimization

### Responsive Design

The application is already responsive, but consider:

1. **PWA**: Add service worker
2. **Touch Gestures**: For mobile interactions
3. **Performance**: Optimize for mobile networks
4. **Testing**: Test on various devices

## 🆘 Troubleshooting

### Common Issues

1. **MetaMask Connection**
   - Ensure MetaMask is unlocked
   - Check network configuration
   - Clear browser cache

2. **Contract Deployment Failed**
   - Check gas fees
   - Verify private key
   - Ensure network is correct

3. **API Errors**
   - Check environment variables
   - Verify Firebase configuration
   - Check CORS settings

4. **Frontend Build Issues**
   - Clear node_modules and reinstall
   - Check environment variables
   - Verify dependencies

### Debug Mode

Enable debug logging:

**Backend:**
```env
DEBUG=*
```

**Frontend:**
```javascript
console.log('Debug info:', data);
```

## 📞 Support

For deployment issues:

1. Check this guide first
2. Review error logs
3. Search GitHub issues
4. Contact support team

---

**Happy Deploying! 🎉**
