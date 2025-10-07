import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';
import { aggregateJobsFromAllSources } from './job-sources.tsx';

const app = new Hono();

app.use('*', cors({
  origin: '*',
  allowHeaders: ['*'],
  allowMethods: ['*'],
}));

app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Helper function to get user from token
async function getUserFromToken(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return null;
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) {
    return null;
  }
  
  return user;
}

// Auth routes
app.post('/make-server-2b6a8a1f/signup', async (c) => {
  try {
    const { name, email, password } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ user: data.user });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

// Resume routes
app.get('/make-server-2b6a8a1f/resume/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const resumeData = await kv.get(`resume:${userId}`);
    return c.json({ resume: resumeData || null });
  } catch (error) {
    console.log('Get resume error:', error);
    return c.json({ error: 'Error retrieving resume' }, 500);
  }
});

app.post('/make-server-2b6a8a1f/resume/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const resumeData = await c.req.json();
    await kv.set(`resume:${userId}`, resumeData);
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Save resume error:', error);
    return c.json({ error: 'Error saving resume' }, 500);
  }
});

// Skills routes
app.get('/make-server-2b6a8a1f/skills/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const skillsData = await kv.get(`skills:${userId}`);
    return c.json({ skills: skillsData || [] });
  } catch (error) {
    console.log('Get skills error:', error);
    return c.json({ error: 'Error retrieving skills' }, 500);
  }
});

app.post('/make-server-2b6a8a1f/skills/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const skillsData = await c.req.json();
    await kv.set(`skills:${userId}`, skillsData);
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Save skills error:', error);
    return c.json({ error: 'Error saving skills' }, 500);
  }
});

// Saved jobs routes
app.get('/make-server-2b6a8a1f/saved-jobs/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const savedJobs = await kv.get(`saved-jobs:${userId}`);
    return c.json({ savedJobs: savedJobs || [] });
  } catch (error) {
    console.log('Get saved jobs error:', error);
    return c.json({ error: 'Error retrieving saved jobs' }, 500);
  }
});

app.post('/make-server-2b6a8a1f/saved-jobs/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const { jobId, action } = await c.req.json();
    const savedJobs = await kv.get(`saved-jobs:${userId}`) || [];
    
    let updatedSavedJobs;
    if (action === 'save') {
      updatedSavedJobs = [...savedJobs, jobId];
    } else if (action === 'unsave') {
      updatedSavedJobs = savedJobs.filter((id: string) => id !== jobId);
    } else {
      return c.json({ error: 'Invalid action' }, 400);
    }
    
    await kv.set(`saved-jobs:${userId}`, updatedSavedJobs);
    return c.json({ success: true, savedJobs: updatedSavedJobs });
  } catch (error) {
    console.log('Save/unsave job error:', error);
    return c.json({ error: 'Error updating saved jobs' }, 500);
  }
});

// Debug endpoint to check API status
app.get('/make-server-2b6a8a1f/debug/api-status', async (c) => {
  const rapidApiKey = Deno.env.get('RAPIDAPI_KEY');
  const adzunaAppId = Deno.env.get('ADZUNA_APP_ID');
  const adzunaAppKey = Deno.env.get('ADZUNA_APP_KEY');
  
  return c.json({
    jsearch: {
      configured: !!rapidApiKey,
      keyLength: rapidApiKey ? rapidApiKey.length : 0,
      keyPrefix: rapidApiKey ? rapidApiKey.substring(0, 8) + '...' : 'Not set',
      status: rapidApiKey ? 'Ready - Will fetch from LinkedIn, Indeed, Glassdoor, etc.' : 'Not configured'
    },
    adzuna: {
      configured: !!(adzunaAppId && adzunaAppKey),
      status: (adzunaAppId && adzunaAppKey) ? 'Ready' : 'Not configured'
    },
    freeAPIs: {
      remotive: { available: true, description: 'Remote jobs - Always active' },
      themuse: { available: true, description: 'Quality companies - Always active' },
      usajobs: { available: true, description: 'Government jobs - Always active' }
    }
  });
});

// Test endpoint to check job sources - DETAILED BREAKDOWN
app.get('/make-server-2b6a8a1f/debug/test-sources', async (c) => {
  const query = c.req.query('query') || 'software engineer';
  const location = c.req.query('location') || '';
  
  const rapidApiKey = Deno.env.get('RAPIDAPI_KEY');
  const adzunaAppId = Deno.env.get('ADZUNA_APP_ID');
  const adzunaAppKey = Deno.env.get('ADZUNA_APP_KEY');
  
  console.log(`\n🔍 DEBUG TEST - Query: "${query}", Location: "${location}"`);
  
  const results = await aggregateJobsFromAllSources(query, location, 1, {
    rapidApiKey,
    adzunaAppId,
    adzunaAppKey
  });
  
  // Count jobs by source
  const jobsBySource: { [key: string]: number } = {};
  results.jobs.forEach(job => {
    const source = job.source || 'Unknown';
    jobsBySource[source] = (jobsBySource[source] || 0) + 1;
  });
  
  return c.json({
    query,
    location,
    totalJobs: results.jobs.length,
    sourcesReported: results.sources,
    sourcesInJobs: Object.keys(jobsBySource),
    jobCountBySource: jobsBySource,
    apiKeysConfigured: {
      jsearch: !!rapidApiKey,
      adzuna: !!(adzunaAppId && adzunaAppKey)
    },
    jobSample: results.jobs.slice(0, 5).map(j => ({
      title: j.title,
      company: j.company,
      source: j.source
    }))
  });
});

// Learning paths progress routes
app.get('/make-server-2b6a8a1f/learning-progress/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const progress = await kv.get(`learning-progress:${userId}`);
    return c.json({ progress: progress || {} });
  } catch (error) {
    console.log('Get learning progress error:', error);
    return c.json({ error: 'Error retrieving learning progress' }, 500);
  }
});

app.post('/make-server-2b6a8a1f/learning-progress/:userId', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }

    const progressData = await c.req.json();
    await kv.set(`learning-progress:${userId}`, progressData);
    
    return c.json({ success: true });
  } catch (error) {
    console.log('Save learning progress error:', error);
    return c.json({ error: 'Error saving learning progress' }, 500);
  }
});

// Authenticated job search (with resume matching)
app.get('/make-server-2b6a8a1f/jobs/search', async (c) => {
  try {
    const user = await getUserFromToken(c.req.raw);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const query = c.req.query('query') || 'software engineer';
    const location = c.req.query('location') || '';
    const page = parseInt(c.req.query('page') || '1');
    
    let jobs = [];
    let dataSource = 'mock';
    let sourcesUsed: string[] = [];
    
    // Get all available API keys
    const rapidApiKey = Deno.env.get('RAPIDAPI_KEY');
    const adzunaAppId = Deno.env.get('ADZUNA_APP_ID');
    const adzunaAppKey = Deno.env.get('ADZUNA_APP_KEY');
    
    // Get user's resume for match scoring
    const resumeData = await kv.get(`resume:${user.id}`);
    
    // Use multi-source aggregation to pull from ALL available sources
    try {
      console.log(`🔍 Searching for "${query}" in "${location}" from multiple job boards for user ${user.id}...`);
      
      const result = await aggregateJobsFromAllSources(query, location, page, {
        rapidApiKey,
        adzunaAppId,
        adzunaAppKey
      });
      
      if (result.jobs.length > 0) {
        jobs = result.jobs.map(job => ({
          ...job,
          requirements: extractSkills(job.description),
          matchScore: calculateResumeMatchScore(job, resumeData)
        }));
        sourcesUsed = result.sources;
        dataSource = 'multi-source';
        console.log(`✅ Successfully fetched ${jobs.length} jobs from: ${sourcesUsed.join(', ')}`);
      }
    } catch (error) {
      console.log('Multi-source aggregation error:', error);
    }
    
    // Final fallback to enhanced mock data
    if (jobs.length === 0) {
      jobs = getEnhancedMockJobs(query, location, page);
      jobs = jobs.map(job => ({
        ...job,
        matchScore: calculateResumeMatchScore(job, resumeData)
      }));
      sourcesUsed = ['Demo Data'];
      console.log(`⚠️ Using mock data: ${jobs.length} jobs`);
    }
    
    // Sort by match score
    jobs.sort((a: any, b: any) => b.matchScore - a.matchScore);
    
    return c.json({ 
      jobs: jobs,
      total: jobs.length,
      page: page,
      dataSource: dataSource,
      sources: sourcesUsed
    });
  } catch (error) {
    console.log('Authenticated job search error:', error);
    return c.json({ error: 'Error searching jobs' }, 500);
  }
});

// Public job search (no auth required) - AGGREGATES FROM ALL SOURCES
app.get('/make-server-2b6a8a1f/jobs/search/public', async (c) => {
  try {
    const query = c.req.query('query') || 'software engineer';
    const location = c.req.query('location') || '';
    const page = parseInt(c.req.query('page') || '1');
    
    let jobs = [];
    let dataSource = 'mock';
    let sourcesUsed: string[] = [];
    
    // Get all available API keys
    const rapidApiKey = Deno.env.get('RAPIDAPI_KEY');
    const adzunaAppId = Deno.env.get('ADZUNA_APP_ID');
    const adzunaAppKey = Deno.env.get('ADZUNA_APP_KEY');
    
    // NEW APPROACH: Use multi-source aggregation to pull from ALL available sources
    try {
      console.log(`🔍 Searching for "${query}" in "${location}" from multiple job boards...`);
      
      const result = await aggregateJobsFromAllSources(query, location, page, {
        rapidApiKey,
        adzunaAppId,
        adzunaAppKey
      });
      
      if (result.jobs.length > 0) {
        jobs = result.jobs.map(job => ({
          ...job,
          requirements: extractSkills(job.description),
          matchScore: calculateMatchScore(job, query)
        }));
        sourcesUsed = result.sources;
        dataSource = 'multi-source';
        console.log(`✅ Successfully fetched ${jobs.length} jobs from: ${sourcesUsed.join(', ')}`);
      }
    } catch (error) {
      console.log('Multi-source aggregation error:', error);
    }
    
    // Final fallback to enhanced mock data with realistic variety
    if (jobs.length === 0) {
      jobs = getEnhancedMockJobs(query, location, page);
      sourcesUsed = ['Demo Data'];
      console.log(`⚠️ Using mock data: ${jobs.length} jobs`);
    }
    
    // For public search, no match scores (no user resume data)
    // Just return jobs sorted by most recent
    
    return c.json({ 
      jobs: jobs,
      total: jobs.length,
      page: page,
      dataSource: dataSource,
      sources: sourcesUsed
    });
  } catch (error) {
    console.log('Public job search error:', error);
    return c.json({ error: 'Error searching jobs' }, 500);
  }
});

// REMOVED DUPLICATE ENDPOINT - Using aggregateJobsFromAllSources above (line 303)

// Helper function to format posted date
function formatPostedDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  } catch {
    return 'Recently posted';
  }
}

// Helper function to extract skills from job description
function extractSkills(description: string): string[] {
  const commonSkills = [
    'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue', 'Node.js', 'Python', 'Java', 
    'C++', 'C#', 'Ruby', 'PHP', 'Go', 'Rust', 'Swift', 'Kotlin', 'SQL', 'MongoDB',
    'PostgreSQL', 'MySQL', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Git',
    'Agile', 'Scrum', 'REST', 'GraphQL', 'HTML', 'CSS', 'Sass', 'Tailwind',
    'Redux', 'Next.js', 'Express', 'Django', 'Flask', 'Spring', 'Laravel',
    'Figma', 'Adobe Creative Suite', 'Photoshop', 'Illustrator', 'Sketch',
    'UI/UX', 'Design', 'Prototyping', 'User Research', 'Wireframing'
  ];
  
  const skills: string[] = [];
  const lowerDescription = description.toLowerCase();
  
  for (const skill of commonSkills) {
    if (lowerDescription.includes(skill.toLowerCase())) {
      skills.push(skill);
    }
  }
  
  return skills.slice(0, 8); // Limit to 8 skills
}

// Helper function to calculate simple match score based on query
function calculateMatchScore(job: any, query: string | any): number {
  // If query is actually resume data (object), use old logic
  if (typeof query === 'object' && query !== null) {
    const resumeData = query;
    if (!resumeData) return 50; // Base score for new users
    return calculateResumeMatchScore(job, resumeData);
  }
  
  // Simple scoring based on query match
  if (typeof query !== 'string') return 50;
  
  const queryLower = query.toLowerCase();
  const titleLower = job.title?.toLowerCase() || '';
  const descLower = job.description?.toLowerCase() || '';
  
  let score = 50; // Base score
  
  // Title exact match
  if (titleLower.includes(queryLower)) {
    score += 30;
  }
  
  // Description match
  if (descLower.includes(queryLower)) {
    score += 10;
  }
  
  // Recent posting bonus
  if (job.posted?.includes('day') || job.posted?.includes('Today')) {
    score += 10;
  }
  
  return Math.min(100, score);
}

// Helper function to calculate match score based on resume
function calculateResumeMatchScore(job: any, resumeData: any): number {
  if (!resumeData) return 50; // Base score for new users
  
  let score = 0;
  let maxScore = 0;
  
  // Skill matching (40 points max)
  maxScore += 40;
  if (resumeData.skills && resumeData.skills.length > 0 && job.requirements) {
    const userSkills = resumeData.skills.map((s: string) => s.toLowerCase());
    const jobSkills = job.requirements.map((s: string) => s.toLowerCase());
    const matchingSkills = userSkills.filter((skill: string) => 
      jobSkills.some((jobSkill: string) => 
        jobSkill.includes(skill) || skill.includes(jobSkill)
      )
    );
    const skillMatchRatio = matchingSkills.length / Math.max(jobSkills.length, 1);
    score += skillMatchRatio * 40;
  }
  
  // Experience matching (30 points max)
  maxScore += 30;
  if (resumeData.experience && resumeData.experience.length > 0) {
    const yearsOfExperience = resumeData.experience.length; // Simplified calculation
    const jobTitle = job.title.toLowerCase();
    
    // Check if job level matches experience
    if (jobTitle.includes('senior') || jobTitle.includes('lead') || jobTitle.includes('principal')) {
      score += yearsOfExperience >= 5 ? 30 : yearsOfExperience >= 3 ? 20 : 10;
    } else if (jobTitle.includes('junior') || jobTitle.includes('entry')) {
      score += yearsOfExperience <= 2 ? 30 : yearsOfExperience <= 4 ? 20 : 10;
    } else {
      score += yearsOfExperience >= 2 ? 25 : 15;
    }
    
    // Check for relevant experience in job title or description
    for (const exp of resumeData.experience) {
      if (exp.position && job.title.toLowerCase().includes(exp.position.toLowerCase().split(' ')[0])) {
        score += 5;
        break;
      }
    }
  } else {
    score += 10; // Some points for new grads
  }
  
  // Education matching (20 points max)
  maxScore += 20;
  if (resumeData.education && resumeData.education.length > 0) {
    score += 15;
    const hasDegree = resumeData.education.some((edu: any) => 
      edu.degree && (edu.degree.toLowerCase().includes('bachelor') || 
                     edu.degree.toLowerCase().includes('master') || 
                     edu.degree.toLowerCase().includes('phd'))
    );
    if (hasDegree) score += 5;
  } else {
    score += 5; // Some points even without formal education
  }
  
  // Location matching (10 points max)
  maxScore += 10;
  if (job.location.toLowerCase().includes('remote')) {
    score += 10; // Remote jobs are generally more accessible
  } else if (resumeData.personalInfo?.location) {
    const userLocation = resumeData.personalInfo.location.toLowerCase();
    const jobLocation = job.location.toLowerCase();
    if (jobLocation.includes(userLocation) || userLocation.includes(jobLocation)) {
      score += 10;
    } else {
      score += 3; // Partial points for being specific about location
    }
  }
  
  // Normalize score to 0-100 range
  const normalizedScore = Math.min(100, Math.max(0, Math.round((score / maxScore) * 100)));
  
  return normalizedScore;
}

// Enhanced mock jobs function for fallback
function getEnhancedMockJobs(query: string, location: string, page: number): any[] {
  const jobTemplates = [
    {
      title: 'Senior Software Engineer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120,000 - $160,000',
      description: 'We are looking for a senior software engineer to join our growing team. You will work on building scalable web applications using modern technologies and lead technical initiatives.',
      requirements: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'TypeScript']
    },
    {
      title: 'Frontend Developer',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Full-time',
      salary: '$80,000 - $110,000',
      description: 'Join our fast-paced startup as a frontend developer. Build beautiful, responsive user interfaces and collaborate with designers and backend engineers.',
      requirements: ['React', 'TypeScript', 'CSS', 'HTML', 'Git', 'REST']
    },
    {
      title: 'Full Stack Developer',
      company: 'MegaCorp Ltd.',
      location: 'New York, NY',
      type: 'Contract',
      salary: '$70 - $90/hour',
      description: 'We need a full stack developer for a 6-month project building an internal tool. Experience with Python backend and React frontend required.',
      requirements: ['Python', 'Django', 'React', 'AWS', 'Docker', 'PostgreSQL']
    },
    {
      title: 'UI/UX Designer',
      company: 'Design Studio',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      salary: '$70,000 - $95,000',
      description: 'Creative UI/UX designer needed for innovative projects. Design user-centered digital experiences and conduct user research.',
      requirements: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research', 'Wireframing']
    },
    {
      title: 'Backend Engineer',
      company: 'DataFlow Systems',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$100,000 - $140,000',
      description: 'Build and maintain scalable backend services and APIs. Work with microservices architecture and cloud infrastructure.',
      requirements: ['Node.js', 'Python', 'MongoDB', 'Kubernetes', 'AWS', 'REST']
    },
    {
      title: 'Junior Frontend Developer',
      company: 'WebCraft Agency',
      location: 'Remote',
      type: 'Full-time',
      salary: '$60,000 - $75,000',
      description: 'Entry-level position for a motivated frontend developer. Learn from experienced engineers while building client websites.',
      requirements: ['HTML', 'CSS', 'JavaScript', 'React', 'Git']
    },
    {
      title: 'DevOps Engineer',
      company: 'CloudFirst Inc.',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$110,000 - $150,000',
      description: 'Manage cloud infrastructure and CI/CD pipelines. Ensure system reliability and automate deployment processes.',
      requirements: ['AWS', 'Docker', 'Kubernetes', 'Python', 'Terraform', 'Git']
    },
    {
      title: 'Mobile Developer',
      company: 'AppMakers Studio',
      location: 'Chicago, IL',
      type: 'Full-time',
      salary: '$90,000 - $120,000',
      description: 'Develop native iOS and Android applications. Collaborate with designers to create delightful mobile experiences.',
      requirements: ['React Native', 'Swift', 'Kotlin', 'TypeScript', 'REST', 'Git']
    },
    {
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$115,000 - $145,000',
      description: 'Analyze large datasets and build machine learning models. Provide insights to drive business decisions.',
      requirements: ['Python', 'SQL', 'Machine Learning', 'TensorFlow', 'Pandas', 'Statistics']
    },
    {
      title: 'Product Designer',
      company: 'Creative Labs',
      location: 'Remote',
      type: 'Full-time',
      salary: '$85,000 - $115,000',
      description: 'Design end-to-end product experiences. Work closely with product managers and engineers to ship great products.',
      requirements: ['Figma', 'Sketch', 'Prototyping', 'User Research', 'Design Systems', 'UI/UX']
    }
  ];
  
  // Filter by query if provided
  let filteredJobs = jobTemplates;
  if (query) {
    const queryLower = query.toLowerCase();
    filteredJobs = jobTemplates.filter(job => 
      job.title.toLowerCase().includes(queryLower) || 
      job.description.toLowerCase().includes(queryLower) ||
      job.requirements.some(req => req.toLowerCase().includes(queryLower))
    );
  }
  
  // Filter by location if provided
  if (location && location !== 'all') {
    const locationLower = location.toLowerCase();
    filteredJobs = filteredJobs.filter(job => 
      job.location.toLowerCase().includes(locationLower)
    );
  }
  
  // Add IDs and posted dates
  return filteredJobs.map((job, index) => ({
    ...job,
    id: `job-${page}-${index}`,
    posted: ['1 day ago', '2 days ago', '3 days ago', '5 days ago', '1 week ago', '2 weeks ago'][index % 6],
    url: `https://example.com/jobs/${page}-${index}`
  }));
}

Deno.serve(app.fetch);