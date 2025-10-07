// Multi-source job aggregation system
// This demonstrates how to fetch from multiple free/low-cost APIs

export interface JobSource {
  name: string;
  fetchJobs: (query: string, location: string, page: number) => Promise<any[]>;
  enabled: boolean;
}

// 1. Remotive API (Free - Remote jobs only)
export async function fetchRemotiveJobs(query: string): Promise<any[]> {
  try {
    console.log(`🔍 Remotive API call for query: "${query}"`);
    const response = await fetch('https://remotive.com/api/remote-jobs');
    
    console.log(`Remotive API response status: ${response.status}`);
    
    if (!response.ok) {
      console.log(`Remotive API returned non-OK status`);
      return [];
    }
    
    const data = await response.json();
    const jobs = data.jobs || [];
    
    console.log(`Remotive API returned ${jobs.length} total jobs`);
    
    // Filter by query - be flexible with matching
    const queryLower = query.toLowerCase();
    const queryWords = queryLower.split(' ').filter(w => w.length > 2); // Split into words, ignore short words
    
    const filtered = jobs.filter((job: any) => {
      const title = job.title?.toLowerCase() || '';
      const company = job.company_name?.toLowerCase() || '';
      const category = job.category?.toLowerCase() || '';
      const description = job.description?.toLowerCase() || '';
      
      // Match if query is in title/category OR if any query word matches
      return title.includes(queryLower) || 
             category.includes(queryLower) ||
             queryWords.some(word => 
               title.includes(word) || 
               category.includes(word) || 
               description.includes(word)
             );
    });
    
    console.log(`Remotive: ${filtered.length} jobs match query "${query}"`);
    
    return filtered
      .slice(0, 10)
      .map((job: any) => ({
        id: `remotive-${job.id}`,
        title: job.title,
        company: job.company_name,
        location: 'Remote',
        type: job.job_type || 'Full-time',
        salary: 'Not specified',
        description: job.description || '',
        requirements: [],
        posted: job.publication_date || 'Recently',
        url: job.url,
        source: 'Remotive',
        logo: job.company_logo
      }));
  } catch (error) {
    console.log('Remotive API error (exception):', error);
    return [];
  }
}

// 2. The Muse API (Free tier - 500 requests/day)
export async function fetchMuseJobs(query: string, location: string, page: number): Promise<any[]> {
  try {
    // The Muse API - fetch latest jobs and filter client-side
    const params = new URLSearchParams({
      page: page.toString(),
      descending: 'true'
    });
    
    if (location) {
      params.append('location', location);
    }
    
    const url = `https://www.themuse.com/api/public/jobs?${params.toString()}`;
    console.log(`🔍 The Muse API call: ${url}`);
    
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (!response.ok) {
      console.log(`The Muse API returned status: ${response.status}`);
      const errorText = await response.text();
      console.log(`The Muse error body: ${errorText.substring(0, 200)}`);
      return [];
    }
    
    const data = await response.json();
    const jobs = data.results || [];
    
    console.log(`The Muse returned ${jobs.length} total jobs before filtering`);
    
    // Filter by query if provided (search in title, company, content)
    let filteredJobs = jobs;
    if (query && query.trim()) {
      const queryLower = query.toLowerCase();
      filteredJobs = jobs.filter((job: any) => {
        const title = job.name?.toLowerCase() || '';
        const company = job.company?.name?.toLowerCase() || '';
        const content = job.contents?.toLowerCase() || '';
        const categories = job.categories?.map((c: any) => c.name?.toLowerCase()).join(' ') || '';
        
        return title.includes(queryLower) || 
               company.includes(queryLower) || 
               content.includes(queryLower) ||
               categories.includes(queryLower);
      });
    }
    
    console.log(`The Muse: ${filteredJobs.length} jobs match query "${query}"`);
    
    return filteredJobs.slice(0, 15).map((job: any) => ({
      id: `muse-${job.id}`,
      title: job.name || 'Untitled Position',
      company: job.company?.name || 'Company',
      location: job.locations?.[0]?.name || 'Location not specified',
      type: job.type || 'Full-time',
      salary: 'Not specified',
      description: job.contents || '',
      requirements: job.categories?.map((c: any) => c.name) || [],
      posted: job.publication_date || 'Recently',
      url: job.refs?.landing_page || '#',
      source: 'The Muse',
      logo: job.company?.short_name || null
    }));
  } catch (error) {
    console.log('The Muse API error (exception):', error);
    return [];
  }
}

// 3. USAJobs API (Free - US Government jobs)
export async function fetchUSAJobs(query: string, location: string): Promise<any[]> {
  try {
    // USAJobs requires an API key for production use, so we'll skip it if not configured
    // For now, return empty array to avoid errors
    console.log(`⚠️ USAJobs: Skipping (requires API key registration at usajobs.gov/api)`);
    return [];
    
    /* Commented out until API key is configured
    const params = new URLSearchParams();
    if (query) params.append('Keyword', query);
    if (location) params.append('LocationName', location);
    params.append('ResultsPerPage', '15');
    
    const url = `https://data.usajobs.gov/api/search?${params.toString()}`;
    console.log(`🔍 USAJobs API call: ${url}`);
    
    const response = await fetch(url, {
      headers: {
        'Host': 'data.usajobs.gov',
        'User-Agent': 'careerpath-app@email.com',
        'Authorization-Key': 'YOUR_API_KEY_HERE'
      }
    });
    
    if (!response.ok) {
      console.log(`USAJobs API returned status: ${response.status}`);
      return [];
    }
    
    const data = await response.json();
    const jobs = data.SearchResult?.SearchResultItems || [];
    
    console.log(`USAJobs returned ${jobs.length} jobs`);
    
    return jobs.map((item: any) => {
      const job = item.MatchedObjectDescriptor;
      return {
        id: `usajobs-${job.PositionID}`,
        title: job.PositionTitle,
        company: job.OrganizationName,
        location: job.PositionLocation?.[0]?.LocationName || 'USA',
        type: 'Full-time',
        salary: job.PositionRemuneration?.[0]?.MinimumRange && job.PositionRemuneration?.[0]?.MaximumRange
          ? `${job.PositionRemuneration[0].MinimumRange} - ${job.PositionRemuneration[0].MaximumRange}`
          : 'Not specified',
        description: job.UserArea?.Details?.JobSummary || '',
        requirements: job.QualificationSummary?.split(';').filter((s: string) => s.trim()) || [],
        posted: job.PublicationStartDate,
        url: job.ApplyURI?.[0] || '',
        source: 'USAJobs',
        logo: null
      };
    });
    */
  } catch (error) {
    console.log('USAJobs API error (exception):', error);
    return [];
  }
}

// 4. Arbeitnow API (Free - No API key needed)
export async function fetchArbeitnowJobs(query: string): Promise<any[]> {
  try {
    console.log(`🔍 Arbeitnow API call for query: "${query}"`);
    
    const response = await fetch('https://www.arbeitnow.com/api/job-board-api', {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'CareerPath-App'
      }
    });
    
    console.log(`Arbeitnow API response status: ${response.status}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log(`Arbeitnow API error response: ${errorText.substring(0, 200)}`);
      return [];
    }
    
    const data = await response.json();
    console.log(`Arbeitnow API response structure:`, JSON.stringify(data).substring(0, 300));
    
    const jobs = data.data || [];
    
    console.log(`Arbeitnow returned ${jobs.length} total jobs`);
    
    if (jobs.length === 0) {
      console.log(`⚠️ Arbeitnow: API returned 0 jobs (API might be down or changed)`);
      return [];
    }
    
    // Filter by query - use word matching like Remotive
    const queryLower = query.toLowerCase();
    const queryWords = queryLower.split(' ').filter(w => w.length > 2);
    
    const filtered = jobs.filter((job: any) => {
      const title = job.title?.toLowerCase() || '';
      const description = job.description?.toLowerCase() || '';
      const company = job.company_name?.toLowerCase() || '';
      const tags = job.tags?.map((t: string) => t.toLowerCase()).join(' ') || '';
      
      return title.includes(queryLower) || 
             tags.includes(queryLower) ||
             queryWords.some(word => 
               title.includes(word) || 
               description.includes(word) ||
               tags.includes(word) ||
               company.includes(word)
             );
    });
    
    console.log(`Arbeitnow: ${filtered.length} jobs match query "${query}"`);
    
    return filtered.slice(0, 15).map((job: any) => ({
      id: `arbeitnow-${job.slug}`,
      title: job.title,
      company: job.company_name,
      location: job.location || 'Remote',
      type: job.job_types?.[0] || 'Full-time',
      salary: 'Not specified',
      description: job.description || '',
      requirements: job.tags || [],
      posted: job.created_at || 'Recently',
      url: job.url,
      source: 'Arbeitnow',
      logo: null
    }));
  } catch (error) {
    console.log('Arbeitnow API error (exception):', error);
    return [];
  }
}

// 6. Adzuna API (Freemium - Requires API key)
export async function fetchAdzunaJobs(
  query: string, 
  location: string, 
  page: number,
  appId: string,
  appKey: string
): Promise<any[]> {
  try {
    const url = `https://api.adzuna.com/v1/api/jobs/us/search/${page}?app_id=${appId}&app_key=${appKey}&results_per_page=20&what=${encodeURIComponent(query)}&where=${encodeURIComponent(location)}`;
    
    const response = await fetch(url);
    if (!response.ok) return [];
    
    const data = await response.json();
    return data.results.map((job: any) => ({
      id: `adzuna-${job.id}`,
      title: job.title,
      company: job.company.display_name,
      location: job.location.display_name,
      type: job.contract_type || 'Full-time',
      salary: job.salary_min && job.salary_max 
        ? `$${Math.round(job.salary_min).toLocaleString()} - $${Math.round(job.salary_max).toLocaleString()}`
        : 'Not specified',
      description: job.description,
      requirements: [],
      posted: new Date(job.created).toLocaleDateString(),
      url: job.redirect_url,
      source: 'Adzuna',
      logo: null
    }));
  } catch (error) {
    console.log('Adzuna API error:', error);
    return [];
  }
}

// 7. JSearch API (Premium - RapidAPI - Aggregates LinkedIn, Indeed, Glassdoor, etc.)
export async function fetchJSearchJobs(
  query: string,
  location: string,
  page: number,
  rapidApiKey: string
): Promise<any[]> {
  try {
    const jsearchUrl = 'https://jsearch.p.rapidapi.com/search';
    const searchQuery = location ? `${query} in ${location}` : query;
    const params = new URLSearchParams({
      query: searchQuery,
      page: page.toString(),
      num_pages: '1',
      date_posted: 'all'
    });
    
    console.log(`🔍 JSearch API call: ${jsearchUrl}?${params.toString()}`);
    
    const response = await fetch(`${jsearchUrl}?${params.toString()}`, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': rapidApiKey,
        'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
      }
    });
    
    console.log(`JSearch API response status: ${response.status}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log(`JSearch API error response: ${errorText}`);
      return [];
    }
    
    const data = await response.json();
    console.log(`JSearch API response:`, JSON.stringify(data).substring(0, 200));
    
    if (!data.data || !Array.isArray(data.data)) {
      console.log(`JSearch API returned invalid data structure`);
      return [];
    }
    
    console.log(`JSearch API returned ${data.data.length} jobs`);
    
    return data.data.map((job: any) => ({
      id: `jsearch-${job.job_id}`,
      title: job.job_title,
      company: job.employer_name,
      location: job.job_city && job.job_state 
        ? `${job.job_city}, ${job.job_state}` 
        : job.job_country || 'Remote',
      type: job.job_employment_type || 'Full-time',
      salary: job.job_min_salary && job.job_max_salary
        ? `${Math.round(job.job_min_salary).toLocaleString()} - ${Math.round(job.job_max_salary).toLocaleString()}`
        : 'Not specified',
      description: job.job_description || '',
      requirements: [],
      posted: job.job_posted_at_datetime_utc || 'Recently',
      url: job.job_apply_link || job.job_google_link || '#',
      source: job.job_publisher || 'JSearch',
      logo: job.employer_logo
    }));
  } catch (error) {
    console.log('JSearch API error (exception):', error);
    return [];
  }
}

// Master aggregation function
export async function aggregateJobsFromAllSources(
  query: string,
  location: string,
  page: number,
  apiKeys: {
    rapidApiKey?: string;
    adzunaAppId?: string;
    adzunaAppKey?: string;
  }
): Promise<{ jobs: any[], sources: string[] }> {
  const allJobs: any[] = [];
  const sourcesUsed: string[] = [];
  
  console.log(`🔍 Starting multi-source job aggregation for query: "${query}", location: "${location}"`);
  console.log(`📊 API Keys status: JSearch=${!!apiKeys.rapidApiKey}, Adzuna=${!!(apiKeys.adzunaAppId && apiKeys.adzunaAppKey)}`);
  
  // 1. Try JSearch (if API key available) - ALWAYS FIRST
  if (apiKeys.rapidApiKey) {
    try {
      console.log(`🔄 Fetching from JSearch (LinkedIn, Indeed, Glassdoor)...`);
      console.log(`   API Key length: ${apiKeys.rapidApiKey.length}, starts with: ${apiKeys.rapidApiKey.substring(0, 10)}...`);
      const jsearchJobs = await fetchJSearchJobs(query, location, page, apiKeys.rapidApiKey);
      console.log(`   JSearch returned ${jsearchJobs.length} jobs`);
      if (jsearchJobs.length > 0) {
        allJobs.push(...jsearchJobs);
        sourcesUsed.push('JSearch (LinkedIn, Indeed, Glassdoor)');
        console.log(`✅ JSearch: ${jsearchJobs.length} jobs found`);
      } else {
        console.log(`⚠️ JSearch: 0 jobs returned (this might be an API issue or rate limit)`);
      }
    } catch (error) {
      console.log(`❌ JSearch error (caught in aggregation):`, error);
    }
  } else {
    console.log(`⚠️ JSearch: API key not available (RAPIDAPI_KEY environment variable not set)`);
  }
  
  // 2. Try Adzuna (if API keys available)
  if (apiKeys.adzunaAppId && apiKeys.adzunaAppKey) {
    try {
      console.log(`🔄 Fetching from Adzuna...`);
      const adzunaJobs = await fetchAdzunaJobs(query, location, page, apiKeys.adzunaAppId, apiKeys.adzunaAppKey);
      if (adzunaJobs.length > 0) {
        allJobs.push(...adzunaJobs);
        sourcesUsed.push('Adzuna');
        console.log(`✅ Adzuna: ${adzunaJobs.length} jobs found`);
      } else {
        console.log(`⚠️ Adzuna: 0 jobs returned`);
      }
    } catch (error) {
      console.log(`❌ Adzuna error:`, error);
    }
  }
  
  // 3. Try all free APIs in parallel (no API key required)
  console.log(`🔄 Fetching from free APIs (Remotive, The Muse, Arbeitnow, USAJobs)...`);
  const [remotiveJobs, museJobs, arbeitnowJobs, usaJobs] = await Promise.all([
    fetchRemotiveJobs(query).catch(err => { console.log('❌ Remotive error:', err); return []; }),
    fetchMuseJobs(query, location, page).catch(err => { console.log('❌ The Muse error:', err); return []; }),
    fetchArbeitnowJobs(query).catch(err => { console.log('❌ Arbeitnow error:', err); return []; }),
    (location.toLowerCase().includes('us') || location === '' 
      ? fetchUSAJobs(query, location).catch(err => { console.log('❌ USAJobs error:', err); return []; })
      : Promise.resolve([]))
  ]);
  
  if (remotiveJobs.length > 0) {
    allJobs.push(...remotiveJobs);
    sourcesUsed.push('Remotive');
    console.log(`✅ Remotive: ${remotiveJobs.length} jobs found`);
  } else {
    console.log(`⚠️ Remotive: 0 jobs returned`);
  }
  
  if (museJobs.length > 0) {
    allJobs.push(...museJobs);
    sourcesUsed.push('The Muse');
    console.log(`✅ The Muse: ${museJobs.length} jobs found`);
  } else {
    console.log(`⚠️ The Muse: 0 jobs returned`);
  }
  
  if (arbeitnowJobs.length > 0) {
    allJobs.push(...arbeitnowJobs);
    sourcesUsed.push('Arbeitnow');
    console.log(`✅ Arbeitnow: ${arbeitnowJobs.length} jobs found`);
  } else {
    console.log(`⚠️ Arbeitnow: 0 jobs returned`);
  }
  
  if (usaJobs.length > 0) {
    allJobs.push(...usaJobs);
    sourcesUsed.push('USAJobs');
    console.log(`✅ USAJobs: ${usaJobs.length} jobs found`);
  } else {
    console.log(`⚠️ USAJobs: 0 jobs returned`);
  }
  
  console.log(`📊 Total jobs before deduplication: ${allJobs.length} from ${sourcesUsed.length} sources`);
  
  // Remove duplicates based on title + company
  const uniqueJobs = allJobs.filter((job, index, self) =>
    index === self.findIndex((j) => 
      j.title.toLowerCase() === job.title.toLowerCase() && 
      j.company.toLowerCase() === job.company.toLowerCase()
    )
  );
  
  console.log(`✅ Total unique jobs after deduplication: ${uniqueJobs.length}`);
  console.log(`📋 Sources used: ${sourcesUsed.join(', ') || 'None'}`);
  
  return {
    jobs: uniqueJobs,
    sources: sourcesUsed
  };
}