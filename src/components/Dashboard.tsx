import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Briefcase, FileText, Target, Users, LogOut } from 'lucide-react';
import { ResumeBuilder } from './ResumeBuilder';
import { JobMatching } from './JobMatching';
import { SkillDevelopment } from './SkillDevelopment';

interface DashboardProps {
  user: { id: string; name: string; email: string };
  accessToken: string;
  onLogout: () => void;
}

type ActiveSection = 'overview' | 'resume' | 'jobs' | 'skills';

export function Dashboard({ user, accessToken, onLogout }: DashboardProps) {
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'resume':
        return <ResumeBuilder user={user} accessToken={accessToken} />;
      case 'jobs':
        return <JobMatching user={user} accessToken={accessToken} />;
      case 'skills':
        return <SkillDevelopment user={user} accessToken={accessToken} />;
      default:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                Welcome back, {user.name}!
              </h2>
              <p className="text-lg text-gray-600">
                Ready to advance your career? Choose a tool to get started.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setActiveSection('resume')}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle>Resume Builder</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    Create and customize professional resumes with our easy-to-use builder.
                  </p>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setActiveSection('jobs')}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle>Job Matching</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    Find job opportunities that match your skills and career goals.
                  </p>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setActiveSection('skills')}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <CardTitle>Skill Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">
                    Track your skills and discover learning paths to advance your career.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">CareerPath</h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setActiveSection('overview')}
                className={`px-3 py-2 rounded-md transition-colors ${
                  activeSection === 'overview' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveSection('resume')}
                className={`px-3 py-2 rounded-md transition-colors ${
                  activeSection === 'resume' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Resume Builder
              </button>
              <button
                onClick={() => setActiveSection('jobs')}
                className={`px-3 py-2 rounded-md transition-colors ${
                  activeSection === 'jobs' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Job Matching
              </button>
              <button
                onClick={() => setActiveSection('skills')}
                className={`px-3 py-2 rounded-md transition-colors ${
                  activeSection === 'skills' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Skill Development
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Hello, {user.name}</span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
}