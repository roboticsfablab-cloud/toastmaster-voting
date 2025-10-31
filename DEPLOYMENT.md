# Railway Deployment Guide

This guide will help you deploy the Toastmaster Voting application to Railway.

## Prerequisites

1. A GitHub account
2. A Railway account (sign up at https://railway.app)
3. Git installed on your computer

## Step 1: Push to GitHub

### 1.1 Create a new repository on GitHub
1. Go to https://github.com/new
2. Name it `toastmaster-voting`
3. Leave it as **Public** or **Private**
4. **DO NOT** initialize with README or .gitignore
5. Click "Create repository"

### 1.2 Push your code
From your project directory, run:
```bash
cd toastmaster-voting
git add .
git commit -m "Initial commit - Toastmaster Voting App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/toastmaster-voting.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 2: Deploy to Railway

### 2.1 Sign up for Railway
1. Go to https://railway.app
2. Click "Login" and sign in with GitHub
3. Authorize Railway to access your GitHub account

### 2.2 Create a new project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Select your `toastmaster-voting` repository

### 2.3 Deploy Backend

1. Railway will detect two folders (backend and frontend)
2. First, deploy the backend:
   - Click "Add Service" or select the backend folder
   - Railway will automatically detect Node.js
   - Click "Deploy"

3. **Add MongoDB database:**
   - In your project, click "+ New"
   - Select "Database" → "MongoDB"
   - Railway will create a MongoDB instance

4. **Configure backend environment variables:**
   - Click on your backend service
   - Go to "Variables" tab
   - Add the following variables:
     - `PORT`: `5000`
     - `MONGODB_URI`: Use the MongoDB connection string from Railway
       - Click on the MongoDB service
       - Copy the `MONGO_URL` variable
       - Paste it as `MONGODB_URI` in backend service
     - `ADMIN_PASSWORD`: `0554938679` (or your preferred password)
   - Click "Deploy" if it doesn't auto-deploy

5. **Get the backend URL:**
   - Go to "Settings" tab
   - Under "Networking", click "Generate Domain"
   - Copy the generated URL (e.g., `https://your-backend.up.railway.app`)

### 2.4 Deploy Frontend

1. Back in your project, click "+ New" → "GitHub Repo"
2. Select your repository again (Railway can deploy multiple services from same repo)
3. This time, configure it for the frontend:
   - Go to "Settings" tab
   - Under "Build & Deploy", set:
     - **Root Directory**: `frontend`
     - **Build Command**: `npm install && npm run build`
     - **Start Command**: `npm run preview` or use static hosting

4. **Configure frontend environment variable:**
   - Go to "Variables" tab
   - Add:
     - `VITE_API_URL`: The backend URL you copied earlier (e.g., `https://your-backend.up.railway.app`)
   - Click "Deploy"

5. **Generate frontend domain:**
   - Go to "Settings" → "Networking"
   - Click "Generate Domain"
   - This is your public voting app URL!

## Step 3: Update Frontend for Production

If you haven't already, make sure your frontend has these files:

**frontend/.env.production** (already created):
```
VITE_API_URL=https://your-backend.up.railway.app
```

**frontend/package.json** - add preview script:
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview --host 0.0.0.0 --port $PORT"
}
```

## Step 4: Verify Deployment

1. Open your frontend URL (e.g., `https://your-frontend.up.railway.app`)
2. Test voting functionality
3. Go to `/admin` and login with your password
4. Create test categories and verify everything works

## Troubleshooting

### Backend won't start
- Check that `MONGODB_URI` is set correctly
- Verify MongoDB service is running
- Check logs in Railway dashboard

### Frontend can't connect to backend
- Verify `VITE_API_URL` is set correctly in frontend variables
- Make sure backend URL includes `https://` protocol
- Check CORS settings if needed

### Database connection issues
- Ensure MongoDB service is running
- Verify connection string format
- Check Railway MongoDB logs

## Cost

- **Free Tier**: Railway provides $5 credit per month
- **Usage**: This app should stay within free limits for small-medium usage
- **Monitoring**: Check your usage in Railway dashboard

## Managing Your App

### View Logs
- Click on each service (backend/frontend/MongoDB)
- Go to "Logs" tab to see real-time logs

### Redeploy
- Push changes to GitHub
- Railway auto-deploys on git push
- Or manually click "Deploy" in Railway dashboard

### Environment Variables
- Update variables in Railway dashboard
- Changes require redeployment

## Stopping/Deleting

To stop spending credits:
1. Go to your project
2. Click "Settings"
3. Scroll to bottom and click "Delete Project"

## Alternative: Frontend on Vercel

For better performance, you can deploy frontend to Vercel (free):

1. Go to https://vercel.com
2. Import your GitHub repository
3. Set Root Directory to `frontend`
4. Add environment variable: `VITE_API_URL=your-backend-url`
5. Deploy

This keeps backend on Railway but puts frontend on Vercel's CDN.

## Support

- Railway Docs: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- GitHub Issues: Your repository issues page

---

Good luck with your deployment! 🚀
