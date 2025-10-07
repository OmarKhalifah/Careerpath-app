import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, MapPin, Clock, DollarSign, Bookmark, ExternalLink, TrendingUp, AlertCircle, Database } from 'lucide-react';
import { savedJobsApi, jobsApi } from '../utils/api';
import { JobMatchingInfo } from './JobMatchingInfo';
import { SetupGuideDialog } from './SetupGuideDialog';
import { Alert, AlertDescription } from './ui/alert';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  matchScore: number;
  posted: string;
  url?: string;
  source?: string;
  logo?: string;
}

interface JobMatchingProps {
  user: { id: string; name: string; email: string };
  accessToken: string;
}

export function JobMatching({ user, accessToken }: JobMatchingProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('all');
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [sortBy, setSortBy] = useState('match');
  const [currentPage, setCurrentPage] = useState(1);
  const [showMatchInfo, setShowMatchInfo] = useState(false);
  const [showSetupGuide, setShowSetupGuide] = useState(false);
  const [dataSource, setDataSource] = useState<string>('mock');
  const [sources, setSources] = useState<string[]>([]);

  // Load saved jobs and initial job search
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load saved jobs
        const savedResponse = await savedJobsApi.get(user.id, accessToken);
        setSavedJobs(new Set(savedResponse.savedJobs || []));

        // Load initial jobs
        await searchJobs();
      } catch (error) {
        console.log('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user.id, accessToken]);

  const searchJobs = async () => {
    setSearching(true);
    try {
      const response = await jobsApi.search(accessToken, searchTerm, locationFilter, currentPage);
      console.log('📊 Job Search Response:', {
        totalJobs: response.jobs?.length || 0,
        dataSource: response.dataSource,
        sourcesArray: response.sources,
        uniqueSourcesInJobs: [...new Set(response.jobs?.map((j: any) => j.source) || [])]
      });
      setJobs(response.jobs || []);
      setDataSource(response.dataSource || 'mock');
      setSources(response.sources || []);
    } catch (error) {
      console.log('Error searching jobs:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    searchJobs();
  };

  const filteredJobs = jobs.filter(job => {
    const matchesType = jobTypeFilter === 'all' || job.type === jobTypeFilter;
    return matchesType;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'match') {
      return b.matchScore - a.matchScore;
    } else if (sortBy === 'recent') {
      // Sort by posted date (mock implementation)
      return a.posted.localeCompare(b.posted);
    }
    return 0;
  });

  const toggleSaveJob = async (jobId: string) => {
    const isSaved = savedJobs.has(jobId);
    
    try {
      if (isSaved) {
        await savedJobsApi.unsaveJob(user.id, jobId, accessToken);
        setSavedJobs(prev => {
          const newSaved = new Set(prev);
          newSaved.delete(jobId);
          return newSaved;
        });
      } else {
        await savedJobsApi.saveJob(user.id, jobId, accessToken);
        setSavedJobs(prev => {
          const newSaved = new Set(prev);
          newSaved.add(jobId);
          return newSaved;
        });
      }
    } catch (error) {
      console.log('Error toggling job save status:', error);
    }
  };

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'bg-green-100 text-green-800 border-green-300';
    if (score >= 80) return 'bg-blue-100 text-blue-800 border-blue-300';
    if (score >= 70) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getMatchLabel = (score: number) => {
    if (score >= 90) return 'Excellent Match';
    if (score >= 80) return 'Great Match';
    if (score >= 70) return 'Good Match';
    return 'Potential Match';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Job Matching</h2>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <p className="text-gray-600">Jobs matched to your skills and experience</p>
            {dataSource === 'multi-source' && sources.length > 0 && (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                <Database className="w-3 h-3 mr-1" />
                {sources.length} source{sources.length > 1 ? 's' : ''}: {sources.slice(0, 2).join(', ')}{sources.length > 2 ? '...' : ''}
              </Badge>
            )}
            {dataSource === 'jsearch' && (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                <Database className="w-3 h-3 mr-1" />
                LinkedIn, Indeed, Glassdoor & 20+ more
              </Badge>
            )}
            {dataSource === 'adzuna' && (
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                <Database className="w-3 h-3 mr-1" />
                Adzuna Network
              </Badge>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => {
            window.open('https://mwexcqsgigtuskuvtjus.supabase.co/functions/v1/make-server-2b6a8a1f/debug/test-sources?query=' + encodeURIComponent(searchTerm || 'software engineer'), '_blank');
          }}>
            <Database className="w-4 h-4 mr-2" />
            Test Sources
          </Button>
          <Button variant="outline">
            <Bookmark className="w-4 h-4 mr-2" />
            Saved ({savedJobs.size})
          </Button>
        </div>
      </div>

      {/* Match Score Info */}
      {showMatchInfo && (
        <JobMatchingInfo onClose={() => setShowMatchInfo(false)} />
      )}

      {/* Setup Guide Dialog */}
      <SetupGuideDialog open={showSetupGuide} onClose={() => setShowSetupGuide(false)} />

      {/* Data Source Info Alert */}
      {!loading && (
        <>
          {dataSource === 'jsearch' && (
            <Alert className="border-green-200 bg-green-50">
              <AlertCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-900">
                <strong>✅ Showing real jobs from:</strong> LinkedIn, Indeed, Glassdoor, ZipRecruiter, and 20+ other platforms via JSearch API.
              </AlertDescription>
            </Alert>
          )}
          {dataSource === 'multi-source' && sources.length > 0 && (
            <Alert className="border-green-200 bg-green-50">
              <AlertCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-900">
                <div>
                  <strong>✅ Aggregating real jobs from {sources.length} source{sources.length > 1 ? 's' : ''}:</strong>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {sources.map((source, idx) => (
                      <Badge key={idx} variant="outline" className="bg-white text-green-700 border-green-300">
                        {source}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          )}
          {dataSource === 'mock' && (
            <Alert className="border-blue-200 bg-blue-50">
              <AlertCircle className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-900">
                <strong>Showing demo jobs.</strong> Set up your free RapidAPI key to fetch live job listings from LinkedIn, Indeed, Glassdoor, and more.{' '}
                <button 
                  onClick={() => setShowSetupGuide(true)}
                  className="underline font-medium hover:text-blue-800"
                >
                  View setup guide
                </button>
              </AlertDescription>
            </Alert>
          )}
        </>
      )}

      {/* Search Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search jobs, skills, or companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>
            
            <Input
              placeholder="Location (e.g., Remote, New York)"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />

            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Full-time">Full-time</SelectItem>
                <SelectItem value="Part-time">Part-time</SelectItem>
                <SelectItem value="Contract">Contract</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex gap-2 mt-4">
            <Button onClick={handleSearch} disabled={searching} className="flex-1">
              {searching ? 'Searching...' : 'Search Jobs'}
            </Button>
            <Button 
              variant="outline"
              onClick={() => setShowMatchInfo(!showMatchInfo)}
            >
              <AlertCircle className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <p className="text-gray-600">
            Showing {sortedJobs.length} {sortedJobs.length === 1 ? 'job' : 'jobs'}
          </p>
          {dataSource === 'mock' && sortedJobs.length > 0 && (
            <Badge 
              variant="outline" 
              className="bg-amber-50 text-amber-700 border-amber-300 cursor-pointer hover:bg-amber-100"
              onClick={() => setShowSetupGuide(true)}
            >
              Demo Mode - Click to configure real jobs
            </Badge>
          )}
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="match">Best Match</SelectItem>
            <SelectItem value="recent">Most Recent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Job listings */}
      {searching ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Finding matching jobs...</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {job.logo && (
                        <img 
                          src={job.logo} 
                          alt={`${job.company} logo`}
                          className="w-10 h-10 rounded object-contain bg-white border border-gray-200 p-1"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      )}
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                        <div className="flex items-center gap-2">
                          <p className="text-blue-600 font-medium">{job.company}</p>
                          {job.source && (
                            <Badge variant="outline" className="text-xs">
                              via {job.source}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <Badge className={`border ${getMatchColor(job.matchScore)}`}>
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {job.matchScore}% {getMatchLabel(job.matchScore)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {job.salary}
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-3 line-clamp-2">{job.description}</p>
                    
                    {job.requirements && job.requirements.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {job.requirements.map((req, index) => (
                          <Badge key={index} variant="secondary">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    )}
                    
                    <p className="text-sm text-gray-500">Posted {job.posted}</p>
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleSaveJob(job.id)}
                      className={`flex items-center gap-2 ${
                        savedJobs.has(job.id) ? 'bg-blue-50 text-blue-600 border-blue-300' : ''
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
                      {savedJobs.has(job.id) ? 'Saved' : 'Save'}
                    </Button>
                    
                    <Button 
                      size="sm" 
                      className="flex items-center gap-2"
                      onClick={() => job.url && window.open(job.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Apply
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {sortedJobs.length === 0 && !searching && (
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">No jobs found matching your criteria.</p>
            <p className="text-sm text-gray-400 mb-4">Try adjusting your search terms or filters.</p>
            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setLocationFilter('');
              setJobTypeFilter('all');
              searchJobs();
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}