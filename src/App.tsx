import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { supabase } from './utils/supabase/client';
import { authApi } from './utils/api';

interface User {
  id: string;
  name: string;
  email: string;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on app load
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.log('Session check error:', error);
        } else if (session?.access_token) {
          setUser({
            id: session.user.id,
            name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User',
            email: session.user.email || ''
          });
          setAccessToken(session.access_token);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log('Session check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      const { data: { session }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.log('Login error:', error);
        throw new Error(error.message);
      }

      if (session?.access_token) {
        setUser({
          id: session.user.id,
          name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User',
          email: session.user.email || ''
        });
        setAccessToken(session.access_token);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.log('Login error:', error);
      throw error;
    }
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    try {
      // First create user via server
      await authApi.signup(name, email, password);
      
      // Then sign them in
      const { data: { session }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.log('Post-signup login error:', error);
        throw new Error(error.message);
      }

      if (session?.access_token) {
        setUser({
          id: session.user.id,
          name: session.user.user_metadata?.name || name,
          email: session.user.email || email
        });
        setAccessToken(session.access_token);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.log('Signup error:', error);
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.log('Logout error:', error);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
      setAccessToken(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && user && accessToken) {
    return <Dashboard user={user} accessToken={accessToken} onLogout={handleLogout} />;
  }

  return <LoginPage onLogin={handleLogin} onSignup={handleSignup} />;
}