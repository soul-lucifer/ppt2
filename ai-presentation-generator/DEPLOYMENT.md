# Deployment Guide

This guide will walk you through deploying the AI Presentation Generator to production.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Deploy Frontend to Vercel](#deploy-frontend-to-vercel)
3. [Deploy Python Service](#deploy-python-service)
4. [Configure Environment Variables](#configure-environment-variables)
5. [Testing Deployment](#testing-deployment)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

Before deploying, ensure you have:
- GitHub account
- Vercel account (free tier works)
- Railway/Render account (for Python service)
- All code pushed to GitHub repository

## Deploy Frontend to Vercel

### Step 1: Import Project to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### Step 2: Configure Build Settings

Vercel should auto-detect these, but verify:
- **Framework Preset:** Next.js
- **Root Directory:** `./`
- **Build Command:** `npm run build`
- **Output Directory:** `.next`

### Step 3: Add Environment Variables

In Vercel Dashboard → Settings → Environment Variables, add:

```
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
PYTHON_SERVICE_URL=https://your-python-service.railway.app
```

(You'll get the Python service URL in the next section)

### Step 4: Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like `https://your-app.vercel.app`

## Deploy Python Service

### Option A: Railway (Recommended - Easiest)

1. Go to [railway.app](https://railway.app)
2. Sign up and create new project
3. Click "Deploy from GitHub repo"
4. Select your repository
5. Click "Add variables" and set:
   - `PORT=8000`
6. Railway will auto-detect Python and deploy
7. Click "Settings" → "Generate Domain" to get your service URL
8. Copy the URL (e.g., `https://your-service.railway.app`)

### Option B: Render

1. Go to [render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** ai-presentation-service
   - **Root Directory:** `python-service`
   - **Environment:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Click "Create Web Service"
6. Copy the service URL

### Option C: Docker + Any Provider

Build and push Docker image:

```bash
cd python-service
docker build -t your-username/ai-service .
docker push your-username/ai-service
```

Then deploy to:
- Google Cloud Run
- AWS Elastic Container Service
- DigitalOcean App Platform
- Fly.io

## Configure Environment Variables

### Update Vercel Environment Variables

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Update `PYTHON_SERVICE_URL` with your deployed Python service URL
3. Click "Redeploy" to apply changes

### Optional: Add Redis for Caching

1. Sign up at [upstash.com](https://upstash.com)
2. Create Redis database
3. Copy connection details
4. Add to Vercel:
   ```
   UPSTASH_REDIS_REST_URL=your_redis_url
   UPSTASH_REDIS_REST_TOKEN=your_redis_token
   ```

## Testing Deployment

### 1. Test Python Service

Open your Python service URL in browser:
```
https://your-service.railway.app/
```

You should see:
```json
{
  "message": "AI Presentation Service",
  "status": "running",
  "version": "1.0.0"
}
```

Test the generate endpoint:
```bash
curl -X POST https://your-service.railway.app/generate \
  -H "Content-Type: application/json" \
  -d '{"topic": "Test", "numSlides": 3}'
```

### 2. Test Frontend

1. Visit your Vercel URL
2. Enter a topic and generate a presentation
3. Verify slides are generated
4. Download PPTX and open in PowerPoint

## Troubleshooting

### Frontend Issues

**Build Fails:**
- Check Vercel build logs
- Ensure all dependencies are in `package.json`
- Verify TypeScript has no errors

**API Calls Failing:**
- Check `PYTHON_SERVICE_URL` is correct
- Ensure Python service is running
- Check browser console for CORS errors

### Python Service Issues

**Service Won't Start:**
- Check Python version is 3.11+
- Ensure all dependencies installed
- Check service logs

**Slow Response Times:**
- Upgrade to paid tier for more resources
- Add Redis caching
- Optimize prompt generation

**Memory Issues:**
- If using AI models, increase memory allocation
- Use quantized models (8-bit)
- Consider using Hugging Face API instead

### Common Errors

**"Failed to fetch":**
- Python service is down
- CORS not configured correctly
- Check network tab in browser dev tools

**"Rate limit exceeded":**
- Too many requests
- Add rate limiting
- Upgrade service tier

**"Timeout":**
- Generation taking too long
- Reduce slide count
- Upgrade to Vercel Pro (60s timeout)

## Monitoring

### Set Up Error Tracking

1. Sign up for [Sentry](https://sentry.io)
2. Add Sentry DSN to environment variables
3. Errors will be tracked automatically

### Set Up Analytics

Vercel includes analytics by default. View in Dashboard → Analytics.

### Set Up Uptime Monitoring

Use [UptimeRobot](https://uptimerobot.com) to monitor:
- Frontend: `https://your-app.vercel.app`
- Python service: `https://your-service.railway.app/health`

## Scaling Considerations

### For 100+ Users/Day

1. Upgrade Vercel to Pro ($20/month)
2. Upgrade Python service to 2GB RAM
3. Add Redis caching
4. Enable CDN

### For 1000+ Users/Day

1. Add database for user accounts
2. Implement queue system for requests
3. Use dedicated AI service (not free tier)
4. Add load balancer for Python service
5. Monitor costs and optimize

## Cost Management

### Free Tier Limits

- Vercel: 100GB bandwidth/month
- Railway: $5 credit/month
- Render: 750 hours/month
- Upstash: 10K requests/day

### When to Upgrade

Upgrade when:
- Response times > 5 seconds
- 429 rate limit errors
- Service crashes from memory
- Need > 10s timeout on Vercel

### Cost Optimization

1. Cache aggressively
2. Optimize image sizes
3. Use edge functions where possible
4. Monitor usage dashboards
5. Set up billing alerts

## Next Steps

After successful deployment:

1. Set up custom domain
2. Configure SSL certificate (automatic on Vercel)
3. Add analytics tracking
4. Set up monitoring and alerts
5. Create user documentation
6. Plan for scaling

## Support

If you encounter issues:

1. Check logs in Vercel/Railway dashboard
2. Review this troubleshooting guide
3. Check GitHub issues
4. Open new issue with:
   - Error message
   - Steps to reproduce
   - Environment details

---

**Deployment complete! Your AI Presentation Generator is now live! 🎉**
