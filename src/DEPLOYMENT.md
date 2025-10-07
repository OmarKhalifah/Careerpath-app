# CareerPath Deployment Guide

## Quick Deploy Options

### 🚀 Vercel (Recommended - 5 minutes)

1. **Prepare the code:**
   ```bash
   git init
   git add .
   git commit -m "Initial CareerPath deployment"
   ```

2. **Push to GitHub:**
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/careerpath-app.git
   git push -u origin main
   ```

3. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "New Project" → Import your repository
   - Vercel auto-detects React app settings
   - Click "Deploy"

4. **Add Environment Variables:**
   - In Vercel dashboard → Project Settings → Environment Variables
   - Add these variables:
   ```
   VITE_SUPABASE_URL = https://mwexcqsgigtuskuvtjus.supabase.co
   VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
   - Redeploy the project

✅ **Your app is now live!** Vercel will give you a URL like `https://careerpath-app.vercel.app`

### 🌐 Netlify Alternative

1. Push code to GitHub (same as above)
2. Go to [netlify.com](https://netlify.com) → "New site from Git"
3. Connect your GitHub repository
4. Build settings are auto-detected
5. Add environment variables in Site Settings → Environment Variables
6. Deploy!

### ⚡ Railway (Full-Stack)

1. Go to [railway.app](https://railway.app)
2. "Deploy from GitHub repo"
3. Select your repository
4. Railway auto-deploys everything including backend functions
5. Add environment variables in Railway dashboard

## Pre-Deployment Checklist

- ✅ Code pushed to GitHub
- ✅ Environment variables configured
- ✅ Supabase project set up
- ✅ Build command works locally (`npm run build`)

## Post-Deployment Steps

1. **Test the deployed app:**
   - Try signing up/logging in
   - Test resume builder
   - Check job matching feature

2. **Configure custom domain (optional):**
   - In Vercel/Netlify dashboard
   - Add your domain and configure DNS

3. **Set up analytics (optional):**
   - Add Vercel Analytics or Google Analytics

## Environment Variables Needed

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Common Issues

**Build fails?**
- Check Node.js version (needs 18+)
- Verify all dependencies in package.json

**App loads but features don't work?**
- Check environment variables are set correctly
- Verify Supabase project is configured

**Authentication issues?**
- Check Supabase Auth settings
- Verify allowed domains in Supabase dashboard

## Support

If you run into issues:
1. Check the deployment logs in your platform's dashboard
2. Verify environment variables match your Supabase project
3. Test locally first with `npm run build && npm run preview`

**Your CareerPath app will be publicly accessible within 5-10 minutes!** 🎉