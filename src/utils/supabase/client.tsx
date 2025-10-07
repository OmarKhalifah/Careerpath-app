import { createClient } from '@supabase/supabase-js';

// Helper function to safely get environment variables
const getEnvVar = (name: string, fallback: string) => {
  try {
    return import.meta?.env?.[name] || fallback;
  } catch {
    return fallback;
  }
};

// Use environment variables in production, fallback to hardcoded values in development
const supabaseUrl = getEnvVar('VITE_SUPABASE_URL', 'https://mwexcqsgigtuskuvtjus.supabase.co');
const supabaseAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13ZXhjcXNnaWd0dXNrdXZ0anVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4MTgwNDcsImV4cCI6MjA3NDM5NDA0N30.h0I3SXa5gABUzry-4elm5dU0gWL7wH7Cg7dc5GCDox8');

// Create a singleton instance of the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);