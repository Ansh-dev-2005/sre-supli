# UPES SRE Supplementary Exam Registration System

## Demo Deployment Guide

### Quick Demo Setup

#### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

#### 1. Clone and Setup
```bash
git clone <your-repo-url>
cd sre
npm install
cd server && npm install
```

#### 2. Environment Configuration
Create `.env` file in `/server` directory:
```env
MONGO_URI=mongodb+srv://ansh2005:ansh2005@cluster0.yyr1k.mongodb.net/sre-supplementary
PORT=5000
JWT_SECRET=upes-sre-supplementary-exam-super-secret-jwt-key-2025
NODE_ENV=production
```

#### 3. Build for Production
```bash
# Build frontend
npm run build

# Start backend
cd server && npm start
```

#### 4. Demo Access
- **Student Portal**: `http://localhost:3000/`
- **Admin Panel**: `http://localhost:3000/admin/login`
- **Admin Credentials**: 
  - Username: `admin`
  - Password: `admin123`

### Features to Demo

#### Student Features ✅
1. **Registration Form**
   - SAP ID, Name, Program, School, Semester input
   - Dynamic course loading based on semester
   - Theory courses (max 4) and Non-Theory courses (unlimited)
   - Real-time validation and course selection summary

2. **Course Selection**
   - Separate sections for Theory and Non-Theory courses
   - Course limits enforcement
   - Visual course selection with checkboxes
   - Selected courses summary before submission

#### Admin Features ✅
1. **Secure Login**
   - JWT-based authentication
   - Automatic redirection after login/logout
   - Protected routes

2. **Course Management**
   - Add/Edit/Delete courses
   - CSV import for bulk course upload
   - Course filtering by semester and type

3. **Registration Management**
   - View all student registrations
   - Detailed registration information
   - CSV export for registrations
   - Registration statistics

4. **Data Operations**
   - Bulk course import via CSV
   - Registration data export
   - Real-time data updates

### Demo Flow Suggestion

1. **Start with Student Portal**
   - Show form validation
   - Select semester and demonstrate course loading
   - Show theory course limit (4 max)
   - Submit a test registration

2. **Switch to Admin Panel**
   - Login with demo credentials
   - Show course management features
   - View the registration that was just created
   - Demonstrate CSV import/export

3. **Highlight Security**
   - Show protected routes
   - Demonstrate logout functionality
   - Show automatic redirects

### Production Deployment Options

#### Option 1: Heroku (Recommended for Demo)
```bash
# Install Heroku CLI
npm install -g heroku

# Create Heroku app
heroku create upes-sre-exam-system

# Add MongoDB addon or use MongoDB Atlas
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production

# Deploy
git add .
git commit -m "Demo deployment"
git push heroku main
```

#### Option 2: Vercel (Frontend) + Railway (Backend)
```bash
# Deploy frontend to Vercel
npm install -g vercel
vercel --prod

# Deploy backend to Railway
# Visit railway.app and connect your GitHub repo
```

#### Option 3: Local Network Demo
```bash
# Start with network access
npm run dev -- --host 0.0.0.0
cd server && npm run dev

# Access from other devices on same network
# http://YOUR_IP_ADDRESS:3000
```

### Demo Checklist
- [ ] Database seeded with sample courses
- [ ] Frontend and backend running
- [ ] Admin credentials working
- [ ] Student registration flow working
- [ ] CSV import/export functional
- [ ] Mobile responsive design working
- [ ] All authentication flows working

### Troubleshooting
- Ensure MongoDB connection is active
- Check environment variables are set
- Verify ports 3000 and 5000 are available
- Test admin login before demo

### Demo Script
1. "This is a supplementary exam registration system for UPES University"
2. "Students can register for failed courses with smart validation"
3. "Admin panel provides complete management capabilities"
4. "System enforces business rules like 4 theory course limit"
5. "Built with modern tech stack: React, Node.js, MongoDB"
