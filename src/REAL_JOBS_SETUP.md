# Real Job Listings Integration Guide

Your CareerPath app now fetches **real job listings from LinkedIn, Indeed, Glassdoor, ZipRecruiter, and other major job boards** using the JSearch API.

## ✅ What's Integrated

The app now pulls live job data from:
- **LinkedIn Jobs**
- **Indeed**
- **Glassdoor**  
- **ZipRecruiter**
- **CareerBuilder**
- **Google for Jobs**
- And many more platforms

## 🔑 Setup Instructions

You've already created the `RAPIDAPI_KEY` secret. Now you need to get your actual API key:

### Step 1: Sign up for RapidAPI

1. Go to [RapidAPI](https://rapidapi.com/auth/sign-up)
2. Create a free account (no credit card required for free tier)

### Step 2: Subscribe to JSearch API

1. Visit the [JSearch API page](https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch)
2. Click **"Subscribe to Test"**
3. Choose the **FREE plan** (150 requests/month - perfect for testing)
   - Note: You can upgrade to Basic ($9.99/mo for 1,500 requests) or higher plans later if needed

### Step 3: Get Your API Key

1. After subscribing, you'll see your API key in the **Code Snippets** section
2. It looks like: `X-RapidAPI-Key: abc123def456...`
3. Copy just the key value (the part after the colon)

### Step 4: Add to Your Environment

1. In your Supabase dashboard or deployment platform
2. Find the environment variables section
3. Set `RAPIDAPI_KEY` to your copied API key value

### Step 5: Test It Out!

1. Restart your server/redeploy if needed
2. Go to the Job Matching page in your app
3. Search for jobs - you should now see:
   - Real job listings from LinkedIn, Indeed, etc.
   - Company logos
   - "Real jobs from LinkedIn, Indeed & more" badge
   - Actual job descriptions and requirements
   - Direct apply links to the original job postings

## 📊 What the Integration Provides

For each job, you get:
- **Job Title** - Actual position names
- **Company Name** - Real companies
- **Company Logo** - Visual branding (when available)
- **Location** - City, state, or "Remote"
- **Job Type** - Full-time, Part-time, Contract, etc.
- **Salary Range** - When provided by the employer
- **Description** - Full job description
- **Requirements** - Automatically extracted skills
- **Posted Date** - When the job was listed
- **Apply Link** - Direct link to apply on the source platform
- **Source** - Shows which platform (LinkedIn, Indeed, etc.)

## 🎯 How It Works

1. **User searches** for jobs with keywords and location
2. **App queries** JSearch API with your search terms
3. **JSearch aggregates** results from 20+ job platforms
4. **Our algorithm** calculates personalized match scores based on your resume
5. **Jobs are ranked** by how well they match your skills and experience

## 💡 Advanced Features

- **Smart Skill Extraction**: Automatically identifies required skills from job descriptions
- **Match Score Algorithm**: Calculates compatibility based on:
  - Skills match (40%)
  - Experience level (30%)
  - Education (20%)
  - Location (10%)
- **Multi-source Fallback**: Falls back to Adzuna API (if configured) or enhanced mock data
- **Real-time Updates**: Jobs are fetched fresh on each search

## 🆓 Free Tier Limits

The free plan includes:
- **150 API calls per month**
- That's approximately:
  - 150 job searches per month
  - Or about 5 searches per day
  - Perfect for development and testing

## 💰 Upgrading

If you need more requests:
- **Basic Plan**: $9.99/mo - 1,500 requests
- **Pro Plan**: $29.99/mo - 5,000 requests
- **Ultra Plan**: $79.99/mo - 15,000 requests

## 🔄 Alternative API Options

You can also integrate:

### Adzuna API
- Free tier available
- Sign up at [Adzuna Developer Portal](https://developer.adzuna.com/)
- Add `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` environment variables
- The app will use this as a fallback

### Direct Platform APIs
- **LinkedIn**: Enterprise partnerships only
- **Indeed**: Publisher program (requires approval)
- **Google Jobs API**: Part of Google Cloud (more complex setup)

## 🐛 Troubleshooting

**No jobs showing up?**
1. Check that `RAPIDAPI_KEY` is set correctly
2. Look at server logs for API errors
3. Verify you haven't exceeded your free tier limit
4. Make sure you subscribed to the JSearch API

**Wrong results?**
1. Try more specific search terms
2. Use location filters
3. The API returns what's actually posted on job boards

**Match scores seem off?**
1. Make sure your resume is up to date
2. Add more skills and experience
3. The algorithm needs data to calculate accurate matches

## 📈 Monitoring Usage

1. Log into your RapidAPI dashboard
2. Go to "My Apps" → "Default Application"
3. Click on "Analytics" to see:
   - API calls made
   - Remaining quota
   - Response times
   - Error rates

## 🎉 Success!

Once configured, your app will display real job opportunities from the world's largest job platforms, matched intelligently to each user's unique qualifications and career goals!