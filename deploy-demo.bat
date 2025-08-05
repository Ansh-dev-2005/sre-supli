@echo off
echo 🎓 UPES SRE Supplementary Exam Registration System
echo 🚀 Starting demo deployment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
npm install

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd server
npm install
cd ..

REM Build frontend for production
echo 🔨 Building frontend for production...
npm run build

REM Copy environment file template
if not exist "server\.env" (
    echo 📝 Creating environment file...
    (
        echo MONGO_URI=mongodb+srv://ansh2005:ansh2005@cluster0.yyr1k.mongodb.net/sre-supplementary
        echo PORT=5000
        echo JWT_SECRET=upes-sre-supplementary-exam-super-secret-jwt-key-2025
        echo NODE_ENV=production
    ) > server\.env
    echo ✅ Environment file created
) else (
    echo ✅ Environment file already exists
)

echo.
echo 🎉 Demo setup complete!
echo.
echo 📋 Demo Instructions:
echo 1. Start the server: cd server ^&^& npm run prod
echo 2. Open browser: http://localhost:5000
echo 3. Student Portal: http://localhost:5000/
echo 4. Admin Panel: http://localhost:5000/admin/login
echo.
echo 🔑 Admin Credentials:
echo    Username: admin
echo    Password: admin123
echo.
echo 🔗 API Health Check: http://localhost:5000/health
echo.
pause
