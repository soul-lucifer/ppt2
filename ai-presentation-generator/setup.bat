@echo off
echo 🚀 Setting up AI Presentation Generator...
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

node --version
echo ✅ Node.js detected
echo.

REM Check Python
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Python is not installed. Please install Python 3.11+ first.
    exit /b 1
)

python --version
echo ✅ Python detected
echo.

REM Install Node dependencies
echo 📦 Installing Node.js dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install Node.js dependencies
    exit /b 1
)
echo ✅ Node.js dependencies installed
echo.

REM Setup Python environment
echo 🐍 Setting up Python environment...
cd python-service

REM Create virtual environment
python -m venv venv
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to create Python virtual environment
    exit /b 1
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install Python dependencies
echo 📦 Installing Python dependencies...
pip install -r requirements.txt
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install Python dependencies
    exit /b 1
)
echo ✅ Python dependencies installed

cd ..

REM Copy environment template
if not exist .env.local (
    echo 📝 Creating .env.local file...
    copy .env.local.example .env.local
    echo ✅ .env.local created. Please edit it with your configuration.
) else (
    echo ⚠️  .env.local already exists. Skipping...
)

echo.
echo 🎉 Setup complete!
echo.
echo To start the development servers:
echo   1. Frontend: npm run dev
echo   2. Python service: npm run python:dev
echo.
echo Then open http://localhost:3000 in your browser
echo.
pause
