# Job Matching System

## 🎯 Overview

The CareerPath app includes an intelligent job matching system that:
- Fetches **real job listings from LinkedIn, Indeed, Glassdoor, ZipRecruiter** and more (when configured)
- Calculates **personalized match scores** based on your resume data
- Ranks jobs by **compatibility** with your skills and experience

## How It Works

The matching algorithm analyzes:

1. **Skills Match (40%)** - Compares your skills with job requirements
2. **Experience Level (30%)** - Matches your experience with job seniority level
3. **Education (20%)** - Evaluates your educational qualifications
4. **Location (10%)** - Considers job location vs. your preferences

Match scores range from 0-100%, with jobs automatically sorted by best match.

## 🚀 Quick Start: Get Real Jobs Now!

**Already Set Up!** You've created the `RAPIDAPI_KEY` secret. Now just add your API key:

1. **Sign up**: Go to [RapidAPI](https://rapidapi.com/auth/sign-up) (free account)
2. **Subscribe**: Visit [JSearch API](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch) and choose FREE plan
3. **Copy Key**: Get your API key from the dashboard  
4. **Add to Environment**: Set `RAPIDAPI_KEY` in your environment variables
5. **Done!** Real jobs from LinkedIn, Indeed, etc. will automatically appear

👉 **[See detailed setup guide](REAL_JOBS_SETUP.md)**

## What You Get

### With RapidAPI Configured (Recommended)
- ✅ **Real job listings** from LinkedIn, Indeed, Glassdoor, ZipRecruiter, and 20+ platforms
- ✅ **Company logos** and branding
- ✅ **Direct apply links** to source platforms
- ✅ **Live job data** updated daily
- ✅ **Free tier**: 150 searches/month

### Without API (Demo Mode)
- 📊 **Enhanced mock data** - Realistic job listings for testing
- 📊 **Real-time matching** - Scores calculated based on your actual resume data
- 📊 **Smart filtering** - Search by keywords, location, and job type

## Optional: Additional Job APIs

### Adzuna API (Alternative/Fallback)

### Setup Steps:

1. **Get Adzuna API Credentials** (free tier available)
   - Sign up at: https://developer.adzuna.com/
   - Get your App ID and App Key

2. **Add Environment Variables**
   - In your deployment platform (Vercel/Netlify/Supabase):
   - Add `ADZUNA_APP_ID` with your App ID
   - Add `ADZUNA_APP_KEY` with your App Key

3. **Restart Your Server**
   - The system will automatically use real job data when credentials are detected
   - Falls back to mock data if credentials are not available

### Other Job APIs

You can also integrate other job APIs by modifying `/supabase/functions/server/index.tsx`:
- **Indeed API** - https://opensource.indeedeng.io/api-documentation/
- **JSearch (RapidAPI)** - https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch
- **Remotive** - https://remotive.com/api
- **GitHub Jobs** - https://jobs.github.com/api

## Benefits of the Current System

Even without real API integration, the matching algorithm provides:
- Personalized job recommendations
- Skill-based matching
- Experience-level filtering
- Resume-driven insights
- Saved jobs functionality

The mock data is comprehensive and realistic, making it perfect for testing and demonstrations.

## Future Enhancements

Potential improvements:
- Machine learning-based matching
- Salary prediction based on skills
- Career path recommendations
- Application tracking
- Interview preparation resources