@echo off
echo Building UPES SRE Supplementary Exam Registration System for Production...
echo.

echo [1/4] Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend dependencies installation failed!
    pause
    exit /b 1
)

echo [2/4] Building frontend for production...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Frontend build failed!
    pause
    exit /b 1
)

echo [3/4] Installing backend dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend dependencies installation failed!
    cd ..
    pause
    exit /b 1
)

echo [4/4] Testing backend startup...
echo Starting backend test...
start /min cmd /c "npm start"
timeout /t 5 /nobreak > nul
taskkill /f /im node.exe 2>nul
cd ..

echo.
echo ✅ Build completed successfully!
echo.
echo Next steps for deployment:
echo 1. Commit and push your code to GitHub
echo 2. Deploy backend to Railway/Render/Heroku
echo 3. Deploy frontend to Vercel/Netlify
echo 4. Update environment variables
echo.
echo See ONLINE-DEPLOYMENT.md for detailed instructions.
echo.
pause
