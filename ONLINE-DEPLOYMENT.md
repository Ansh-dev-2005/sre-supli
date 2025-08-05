# Online Deployment Guide

## Overview
This guide will help you deploy your UPES SRE Supplementary Exam Registration System online using various cloud platforms.

## Deployment Architecture
- **Frontend**: React (Vite) → Vercel/Netlify
- **Backend**: Node.js/Express → Railway/Render/Heroku  
- **Database**: MongoDB → MongoDB Atlas

## Quick Deploy Options

### Option 1: Vercel + Railway (Recommended)

#### Frontend Deployment (Vercel)
1. **Prepare Repository**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "New Project" and import your repository
   - Configure build settings:
     - Framework Preset: `Vite`
     - Root Directory: `./` (leave as default)
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Add Environment Variables:
     ```
     VITE_API_URL=https://your-backend-url.railway.app
     ```
   - Deploy!

#### Backend Deployment (Railway)
1. **Prepare Backend**
   - Go to [railway.app](https://railway.app) and sign in with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository

2. **Configure Railway**
   - Root Directory: `server`
   - Start Command: `npm start`
   - Add Environment Variables:
     ```
     PORT=5000
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sre_exams
     JWT_SECRET=your-production-jwt-secret-key
     ADMIN_PASSWORD=your-secure-admin-password
     NODE_ENV=production
     ```

3. **Get Railway URL**
   - After deployment, copy the generated URL (e.g., `https://your-app.railway.app`)
   - Update Vercel environment variable `VITE_API_URL` with this URL

### Option 2: Netlify + Render

#### Frontend (Netlify)
1. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com) and sign in
   - Drag and drop your `dist` folder after running `npm run build`
   - Or connect GitHub repository

2. **Configure Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```

#### Backend (Render)
1. **Deploy to Render**
   - Go to [render.com](https://render.com) and connect GitHub
   - Create new "Web Service"
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`

2. **Environment Variables**
   ```
   PORT=10000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sre_exams
   JWT_SECRET=your-production-jwt-secret-key
   ADMIN_PASSWORD=your-secure-admin-password
   NODE_ENV=production
   ```

### Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/atlas](https://mongodb.com/atlas)
   - Create free cluster

2. **Configure Database**
   - Create database user
   - Whitelist IP addresses (0.0.0.0/0 for all)
   - Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/sre_exams`

3. **Seed Database** (Optional)
   ```bash
   # Update server/seedDatabase.js with Atlas URI
   node server/seedDatabase.js
   ```

## Environment Variables Reference

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.herokuapp.com
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sre_exams
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
ADMIN_PASSWORD=your-secure-admin-password
NODE_ENV=production
```

## Deployment Checklist

### Pre-deployment
- [ ] All API endpoints use environment variables
- [ ] Frontend builds successfully (`npm run build`)
- [ ] Backend starts without errors (`npm start`)
- [ ] MongoDB connection string ready
- [ ] Admin password decided

### During Deployment
- [ ] Backend deployed and accessible
- [ ] Database connected and seeded
- [ ] Frontend deployed with correct API URL
- [ ] Environment variables configured
- [ ] CORS settings allow frontend domain

### Post-deployment Testing
- [ ] Registration form works
- [ ] Admin login functional
- [ ] Course management works
- [ ] File upload/download works
- [ ] JWT authentication working

## Troubleshooting

### Common Issues
1. **CORS Errors**: Add frontend domain to CORS allowlist
2. **Environment Variables**: Check spelling and values
3. **Database Connection**: Verify MongoDB URI and network access
4. **Build Failures**: Check Node.js version compatibility

### Debug Steps
1. Check deployment logs
2. Verify environment variables
3. Test API endpoints directly
4. Check database connectivity

## Success! 🎉

After deployment:
1. **Frontend URL**: Your Vercel/Netlify domain
2. **Admin Panel**: `your-domain.com/admin`
3. **Default Login**: `admin` / `your-admin-password`

Your UPES SRE Supplementary Exam Registration System is now live!

### Alternative: Deploy to Netlify + Render

#### Backend on Render:
1. Go to [Render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repo
4. Set build command: `cd server && npm install`
5. Set start command: `cd server && npm start`

#### Frontend on Netlify:
1. Go to [Netlify.com](https://netlify.com)
2. Drag & drop the `dist` folder after running `npm run build`

### Alternative: All-in-One Heroku Deployment

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Create Heroku App**
   ```bash
   heroku create upes-sre-exam-system
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set MONGO_URI="mongodb+srv://ansh2005:ansh2005@cluster0.yyr1k.mongodb.net/sre-supplementary"
   heroku config:set JWT_SECRET="upes-sre-supplementary-exam-super-secret-jwt-key-2025"
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Quick Deploy Options

#### Option 1: Vercel (Recommended - Easiest)
```bash
# Build the project
npm run build

# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel --prod
```

#### Option 2: Netlify Drop
1. Run `npm run build`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder
4. Get instant URL

### Environment Configuration

Update your frontend files to use environment variables:

**Create `.env.production`:**
```env
VITE_API_URL=https://your-backend-domain.com
```

**Update API calls in components to use:**
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
```

### Demo URLs Structure
- **Frontend**: `https://upes-sre-exam.vercel.app`
- **Backend**: `https://upes-sre-api.railway.app`
- **Student Portal**: `https://upes-sre-exam.vercel.app/`
- **Admin Login**: `https://upes-sre-exam.vercel.app/admin/login`

### Admin Credentials (same)
- Username: `admin`
- Password: `admin123`

Would you like me to help you set up any specific deployment platform?
