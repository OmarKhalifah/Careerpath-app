# Debug Job Sources

## Quick Test

To check which job sources are working, you can test the following URLs in your browser:

### 1. Check API Configuration Status
```
https://mwexcqsgigtuskuvtjus.supabase.co/functions/v1/make-server-2b6a8a1f/debug/api-status
```

This will show:
- Whether JSearch (RAPIDAPI_KEY) is configured
- Whether Adzuna is configured  
- Status of free APIs

### 2. Test Job Sources
```
https://mwexcqsgigtuskuvtjus.supabase.co/functions/v1/make-server-2b6a8a1f/debug/test-sources?query=software%20engineer&location=
```

This will:
- Actually fetch jobs from all sources
- Show which sources returned results
- Display a sample of jobs with their sources

### 3. Check Server Logs

The server now has detailed logging. To see what's happening:

1. **Open your Supabase Dashboard**: https://supabase.com/dashboard/project/mwexcqsgigtuskuvtjus
2. **Go to**: Functions → make-server-2b6a8a1f → Logs
3. **Search for a job** in your app
4. **Look for these log messages**:
   - `🔍 Starting multi-source job aggregation` - Shows the search started
   - `✅ JSearch: X jobs found` - JSearch is working
   - `✅ Remotive: X jobs found` - Remotive is working
   - `✅ The Muse: X jobs found` - The Muse is working
   - `❌` messages show errors

## Common Issues

### Only Remotive showing up?

**Possible causes:**
1. **JSearch API Key Issue**: 
   - Check if RAPIDAPI_KEY is set correctly
   - Check API quota on RapidAPI dashboard
   - API key might be expired or invalid

2. **Query Too Specific**:
   - Try broader queries like "software" instead of "senior software engineer"
   - Some APIs filter differently

3. **Location Filtering**:
   - The Muse and USAJobs might filter out results based on location
   - Try leaving location blank or use broader terms

### How to Fix

1. **Visit the test endpoint** (link above) to see which sources are working
2. **Check the logs** to see detailed error messages
3. **Try different search queries** - some APIs work better with simpler queries

## Expected Behavior

When everything is working correctly, you should see:
- **JSearch**: 10-20 jobs from LinkedIn, Indeed, Glassdoor, etc.
- **Remotive**: 5-10 remote jobs
- **The Muse**: 5-10 jobs from quality companies
- **USAJobs**: 0-10 government jobs (US locations only)

**Total**: 20-50 jobs per search from multiple sources combined!
