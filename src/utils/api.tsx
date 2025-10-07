// Use environment variables in production, fallback to hardcoded values in development
const getEnvVar = (name: string, fallback: string) => {
  try {
    return import.meta?.env?.[name] || fallback;
  } catch {
    return fallback;
  }
};

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL', 'https://mwexcqsgigtuskuvtjus.supabase.co');
const projectId = supabaseUrl.replace('https://', '').replace('.supabase.co', '');
const publicAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13ZXhjcXNnaWd0dXNrdXZ0anVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4MTgwNDcsImV4cCI6MjA3NDM5NDA0N30.h0I3SXa5gABUzry-4elm5dU0gWL7wH7Cg7dc5GCDox8');

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-2b6a8a1f`;

// Helper function to make authenticated API calls
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Helper function to make authenticated API calls with user token
async function authenticatedApiRequest(endpoint: string, accessToken: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Auth API
export const authApi = {
  signup: async (name: string, email: string, password: string) => {
    return apiRequest('/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },
};

// Resume API
export const resumeApi = {
  get: async (userId: string, accessToken: string) => {
    return authenticatedApiRequest(`/resume/${userId}`, accessToken);
  },
  
  save: async (userId: string, resumeData: any, accessToken: string) => {
    return authenticatedApiRequest(`/resume/${userId}`, accessToken, {
      method: 'POST',
      body: JSON.stringify(resumeData),
    });
  },
};

// Skills API
export const skillsApi = {
  get: async (userId: string, accessToken: string) => {
    return authenticatedApiRequest(`/skills/${userId}`, accessToken);
  },
  
  save: async (userId: string, skillsData: any, accessToken: string) => {
    return authenticatedApiRequest(`/skills/${userId}`, accessToken, {
      method: 'POST',
      body: JSON.stringify(skillsData),
    });
  },
};

// Saved Jobs API
export const savedJobsApi = {
  get: async (userId: string, accessToken: string) => {
    return authenticatedApiRequest(`/saved-jobs/${userId}`, accessToken);
  },
  
  saveJob: async (userId: string, jobId: string, accessToken: string) => {
    return authenticatedApiRequest(`/saved-jobs/${userId}`, accessToken, {
      method: 'POST',
      body: JSON.stringify({ jobId, action: 'save' }),
    });
  },
  
  unsaveJob: async (userId: string, jobId: string, accessToken: string) => {
    return authenticatedApiRequest(`/saved-jobs/${userId}`, accessToken, {
      method: 'POST',
      body: JSON.stringify({ jobId, action: 'unsave' }),
    });
  },
};

// Learning Progress API
export const learningApi = {
  getProgress: async (userId: string, accessToken: string) => {
    return authenticatedApiRequest(`/learning-progress/${userId}`, accessToken);
  },
  
  saveProgress: async (userId: string, progressData: any, accessToken: string) => {
    return authenticatedApiRequest(`/learning-progress/${userId}`, accessToken, {
      method: 'POST',
      body: JSON.stringify(progressData),
    });
  },
};

// Jobs API
export const jobsApi = {
  search: async (accessToken: string, query: string = '', location: string = '', page: number = 1) => {
    const params = new URLSearchParams({
      query,
      location,
      page: page.toString()
    });
    return authenticatedApiRequest(`/jobs/search?${params.toString()}`, accessToken);
  },
};