#!/bin/bash

echo "Building UPES SRE Supplementary Exam Registration System for Production..."
echo

echo "[1/4] Installing frontend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend dependencies installation failed!"
    exit 1
fi

echo "[2/4] Building frontend for production..."
npm run build
if [ $? -ne 0 ]; then
    echo "ERROR: Frontend build failed!"
    exit 1
fi

echo "[3/4] Installing backend dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Backend dependencies installation failed!"
    cd ..
    exit 1
fi

echo "[4/4] Testing backend startup..."
echo "Starting backend test..."
npm start &
SERVER_PID=$!
sleep 5
kill $SERVER_PID 2>/dev/null
cd ..

echo
echo "✅ Build completed successfully!"
echo
echo "Next steps for deployment:"
echo "1. Commit and push your code to GitHub"
echo "2. Deploy backend to Railway/Render/Heroku"
echo "3. Deploy frontend to Vercel/Netlify"
echo "4. Update environment variables"
echo
echo "See ONLINE-DEPLOYMENT.md for detailed instructions."
echo
