# Quick Start Guide

Get your AI Presentation Generator running in 5 minutes!

## 🚀 Super Quick Start

```bash
# 1. Extract the ZIP file
unzip ai-presentation-generator.zip
cd ai-presentation-generator

# 2. Run setup (Linux/Mac)
chmod +x setup.sh
./setup.sh

# OR on Windows
setup.bat

# 3. Start the servers
# Terminal 1:
npm run dev

# Terminal 2:
npm run python:dev

# 4. Open browser
# http://localhost:3000
```

That's it! 🎉

## 📝 What You Need

- Node.js 18+ ([Download](https://nodejs.org))
- Python 3.11+ ([Download](https://python.org))
- 5 minutes of your time

## 🎯 First Use

1. Open http://localhost:3000
2. Enter a topic: "Introduction to Machine Learning"
3. Click "Generate Presentation"
4. Wait 30-60 seconds
5. Preview and download your PPTX!

## 🔧 Configuration

Edit `.env.local` if you want to:
- Connect to a deployed Python service
- Add Redis caching
- Use Hugging Face API

## 🌐 Deploy to Production

See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment guide.

Quick deploy:
1. Push to GitHub
2. Import to Vercel (frontend)
3. Deploy Python service to Railway
4. Update environment variables

## ❓ Common Issues

**Port already in use:**
```bash
# Change port in package.json or kill the process
lsof -ti:3000 | xargs kill
```

**Python dependencies fail:**
```bash
# Use Python 3.11+
python3 --version

# Create fresh virtual environment
rm -rf python-service/venv
python3 -m venv python-service/venv
```

**Build errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

## 📚 Learn More

- Full documentation: [README.md](README.md)
- Deployment guide: [DEPLOYMENT.md](DEPLOYMENT.md)
- API documentation: [API.md](API.md)

## 🆘 Need Help?

1. Check the [README](README.md)
2. Review error messages in terminal
3. Open an issue on GitHub

---

**Happy presenting! 🎤**
