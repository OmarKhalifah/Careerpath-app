import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, Award, GraduationCap, MapPin, X } from 'lucide-react';
import { Button } from './ui/button';

interface JobMatchingInfoProps {
  onClose: () => void;
}

export function JobMatchingInfo({ onClose }: JobMatchingInfoProps) {
  return (
    <Card className="mb-6 border-blue-200 bg-blue-50">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">How Job Matching Works</CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Your match score is calculated based on multiple factors
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Skills Match (40%)</h4>
              <p className="text-sm text-gray-600">
                How well your skills align with job requirements
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Experience (30%)</h4>
              <p className="text-sm text-gray-600">
                Years of experience and relevant job history
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Education (20%)</h4>
              <p className="text-sm text-gray-600">
                Your educational background and qualifications
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Location (10%)</h4>
              <p className="text-sm text-gray-600">
                Proximity to job location or remote options
              </p>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-gray-700">Match Score Ranges:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-green-100 text-green-800 border-green-300">
              90-100% Excellent Match
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-300">
              80-89% Great Match
            </Badge>
            <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
              70-79% Good Match
            </Badge>
            <Badge className="bg-gray-100 text-gray-800 border-gray-300">
              0-69% Potential Match
            </Badge>
          </div>
        </div>

        <div className="pt-3 border-t border-blue-200">
          <p className="text-sm text-gray-600">
            💡 <strong>Pro Tip:</strong> Keep your resume updated with current skills and experience to get more accurate job matches.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}