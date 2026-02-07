# AI Presentation Generator

🚀 Generate professional PowerPoint presentations using AI - completely free and open source!

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Python](https://img.shields.io/badge/Python-3.11-blue)

## 🌟 Features

- **AI-Powered Content Generation**: Create presentation slides from simple text prompts
- **Professional Templates**: Beautiful, ready-to-use slide designs
- **Real-time Preview**: See your slides as they're generated
- **Easy Export**: Download as PowerPoint (.pptx) format
- **Customizable**: Choose audience, tone, and number of slides
- **Free & Open Source**: No API costs, runs on free tier services

## 🎯 Demo

Visit the live demo: [Coming Soon]

## 🏗️ Architecture

### Frontend
- **Next.js 14** with App Router
- **React 18** for UI components
- **Tailwind CSS** for styling
- **TypeScript** for type safety

### Backend
- **Vercel Serverless Functions** for API routes
- **Python FastAPI** for AI processing
- **PptxGenJS** for PowerPoint generation

### AI Models (Optional)
- **Mistral-7B** or **LLaMA-2** for content generation
- **Hugging Face** Inference API support

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- Git

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-presentation-generator.git
cd ai-presentation-generator
```

2. **Install Node dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.local.example .env.local
# Edit .env.local with your configuration
```

4. **Set up Python service**
```bash
cd python-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ..
```

5. **Run development servers**

In one terminal (Frontend):
```bash
npm run dev
```

In another terminal (Python service):
```bash
npm run python:dev
# OR
cd python-service && uvicorn app.main:app --reload
```

6. **Open your browser**
```
http://localhost:3000
```

## 🚀 Deployment

### Deploy to Vercel (Frontend)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Set environment variables in Vercel Dashboard**
- `NEXT_PUBLIC_APP_URL`: Your Vercel URL
- `PYTHON_SERVICE_URL`: Your Python service URL
- Other variables from `.env.local.example`

### Deploy Python Service

#### Option 1: Railway.app (Recommended - Free Tier)
1. Sign up at [railway.app](https://railway.app)
2. Create new project from GitHub repo
3. Select `python-service` directory
4. Railway will auto-detect and deploy

#### Option 2: Docker
```bash
cd python-service
docker build -t ai-service .
docker run -p 8000:8000 ai-service
```

#### Option 3: Render.com
1. Sign up at [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repo
4. Set Root Directory: `python-service`
5. Build Command: `pip install -r requirements.txt`
6. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

## ⚙️ Configuration

### Environment Variables

**Required:**
- `NEXT_PUBLIC_APP_URL`: Your application URL
- `PYTHON_SERVICE_URL`: Python AI service URL

**Optional:**
- `BLOB_READ_WRITE_TOKEN`: Vercel Blob storage token
- `UPSTASH_REDIS_REST_URL`: Redis URL for caching
- `UPSTASH_REDIS_REST_TOKEN`: Redis token
- `HUGGINGFACE_API_KEY`: If using HuggingFace API

### Customization

**Modify Templates:**
Edit `src/lib/pptx/generator.ts` to change slide designs, colors, and layouts.

**Change AI Prompts:**
Edit `python-service/app/main.py` to customize content generation logic.

**Add New Features:**
- Image generation: Integrate Stable Diffusion or Unsplash API
- More templates: Add template selection in `GeneratorForm.tsx`
- User accounts: Add authentication with NextAuth.js

## 📁 Project Structure

```
ai-presentation-generator/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── generate/          # Generation page
│   │   └── preview/           # Preview page
│   ├── components/            # React components
│   ├── lib/                   # Utility libraries
│   │   ├── ai/               # AI integration
│   │   └── pptx/             # PPTX generation
│   └── styles/               # CSS styles
├── python-service/            # Python AI service
│   ├── app/
│   │   └── main.py           # FastAPI application
│   ├── requirements.txt
│   └── Dockerfile
├── public/                    # Static assets
└── .github/workflows/         # CI/CD
```

## 🔧 API Endpoints

### Frontend API Routes

**POST /api/generate**
- Generate presentation slides
- Body: `{ topic, numSlides, audience, tone }`
- Returns: `{ slides: [...], metadata: {...} }`

**POST /api/export**
- Export slides to PPTX
- Body: `{ slides: [...] }`
- Returns: PPTX file download

### Python Service Endpoints

**GET /**
- Health check
- Returns: `{ message, status, version }`

**POST /generate**
- Generate slide content using AI
- Body: `{ topic, numSlides, audience, tone }`
- Returns: `{ slides: [...], metadata: {...} }`

## 🛠️ Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Building for Production
```bash
npm run build
npm start
```

## 💰 Cost Breakdown

**Free Tier (Monthly):**
- Vercel: Free (Hobby plan)
- Railway: $5 credit (first month free)
- Upstash Redis: Free (10K requests/day)
- Hugging Face API: Free (30K requests/month)

**Total:** $0-5/month for MVP

**Production Scale (1000+ users):**
- Vercel Pro: $20/month
- Railway/Render: $20/month
- Redis: $10/month
- Total: ~$50/month

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [FastAPI](https://fastapi.tiangolo.com/) - Python web framework
- [PptxGenJS](https://gitbrent.github.io/PptxGenJS/) - PowerPoint generation
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vercel](https://vercel.com/) - Deployment platform
- [Hugging Face](https://huggingface.co/) - AI models

## 📧 Contact

For questions or support, please open an issue on GitHub.

## 🗺️ Roadmap

- [ ] Image generation integration
- [ ] Multiple template themes
- [ ] User accounts and saved presentations
- [ ] Collaboration features
- [ ] Mobile app
- [ ] API for third-party integrations

---

**Built with ❤️ using AI and modern web technologies**
