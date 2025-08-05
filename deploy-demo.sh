#!/bin/bash

# UPES SRE Demo Deployment Script
echo "🎓 UPES SRE Supplementary Exam Registration System"
echo "🚀 Starting demo deployment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd server
npm install
cd ..

# Build frontend for production
echo "🔨 Building frontend for production..."
npm run build

# Copy environment file template
if [ ! -f "server/.env" ]; then
    echo "📝 Creating environment file..."
    cat > server/.env << EOL
MONGO_URI=mongodb+srv://ansh2005:ansh2005@cluster0.yyr1k.mongodb.net/sre-supplementary
PORT=5000
JWT_SECRET=upes-sre-supplementary-exam-super-secret-jwt-key-2025
NODE_ENV=production
EOL
    echo "✅ Environment file created"
else
    echo "✅ Environment file already exists"
fi

echo ""
echo "🎉 Demo setup complete!"
echo ""
echo "📋 Demo Instructions:"
echo "1. Start the server: cd server && npm run prod"
echo "2. Open browser: http://localhost:5000"
echo "3. Student Portal: http://localhost:5000/"
echo "4. Admin Panel: http://localhost:5000/admin/login"
echo ""
echo "🔑 Admin Credentials:"
echo "   Username: admin"
echo "   Password: admin123"
echo ""
echo "🔗 API Health Check: http://localhost:5000/health"
echo ""
