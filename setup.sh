#!/bin/bash

echo "🚀 Setting up AI Presentation Generator..."
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.11+ first."
    exit 1
fi

echo "✅ Python $(python3 --version) detected"
echo ""

# Install Node dependencies
echo "📦 Installing Node.js dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install Node.js dependencies"
    exit 1
fi
echo "✅ Node.js dependencies installed"
echo ""

# Setup Python environment
echo "🐍 Setting up Python environment..."
cd python-service

# Create virtual environment
python3 -m venv venv
if [ $? -ne 0 ]; then
    echo "❌ Failed to create Python virtual environment"
    exit 1
fi

# Activate virtual environment
source venv/bin/activate

# Install Python dependencies
echo "📦 Installing Python dependencies..."
pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "❌ Failed to install Python dependencies"
    exit 1
fi
echo "✅ Python dependencies installed"

cd ..

# Copy environment template
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp .env.local.example .env.local
    echo "✅ .env.local created. Please edit it with your configuration."
else
    echo "⚠️  .env.local already exists. Skipping..."
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the development servers:"
echo "  1. Frontend: npm run dev"
echo "  2. Python service: npm run python:dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
