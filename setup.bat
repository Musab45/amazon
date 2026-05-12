@echo off
REM Amazon Mock MERN Application Setup Script for Windows

echo.
echo 🚀 Starting Amazon Mock MERN Application Setup...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

echo ✅ Node.js found
echo.

REM Install server dependencies
echo 📦 Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install server dependencies
    exit /b 1
)
cd ..

REM Install client dependencies
echo 📦 Installing client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install client dependencies
    exit /b 1
)
cd ..

echo.
echo ✅ Installation complete!
echo.
echo 📝 Next steps:
echo 1. Make sure MongoDB is running (local or Atlas)
echo 2. Update server/.env with your MongoDB URI
echo 3. Run: npm start (from root directory) or start both servers separately:
echo    Terminal 1: cd server ^&^& npm run dev
echo    Terminal 2: cd client ^&^& npm start
echo.
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.
pause
