import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/badge';

interface SetupGuideDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SetupGuideDialog({ open, onClose }: SetupGuideDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Get Real Jobs from LinkedIn & Indeed</DialogTitle>
          <DialogDescription>
            Set up your free RapidAPI key to fetch live job listings from 20+ platforms
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Step 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                1
              </div>
              <h3 className="font-semibold text-lg">Sign up for RapidAPI</h3>
            </div>
            <p className="text-sm text-gray-600 ml-10">
              Create a free account (no credit card required)
            </p>
            <Button 
              variant="outline" 
              className="ml-10"
              onClick={() => window.open('https://rapidapi.com/auth/sign-up', '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Go to RapidAPI
            </Button>
          </div>

          {/* Step 2 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                2
              </div>
              <h3 className="font-semibold text-lg">Subscribe to JSearch API</h3>
            </div>
            <p className="text-sm text-gray-600 ml-10">
              Choose the FREE plan (150 searches/month - perfect for testing)
            </p>
            <Button 
              variant="outline" 
              className="ml-10"
              onClick={() => window.open('https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch', '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Subscribe to JSearch
            </Button>
          </div>

          {/* Step 3 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                3
              </div>
              <h3 className="font-semibold text-lg">Get Your API Key</h3>
            </div>
            <p className="text-sm text-gray-600 ml-10">
              After subscribing, copy your API key from the Code Snippets section
            </p>
            <div className="ml-10 p-3 bg-gray-100 rounded text-sm font-mono">
              X-RapidAPI-Key: <span className="text-blue-600">abc123def456...</span>
            </div>
          </div>

          {/* Step 4 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                4
              </div>
              <h3 className="font-semibold text-lg">Add to Environment Variables</h3>
            </div>
            <p className="text-sm text-gray-600 ml-10">
              In your deployment platform (Supabase/Vercel/Netlify), set:
            </p>
            <div className="ml-10 p-3 bg-gray-100 rounded text-sm font-mono">
              <strong>Variable:</strong> RAPIDAPI_KEY<br />
              <strong>Value:</strong> [your API key]
            </div>
          </div>

          {/* Step 5 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg">Done! Test It Out</h3>
            </div>
            <p className="text-sm text-gray-600 ml-10">
              Restart your server and search for jobs. You should see:
            </p>
            <div className="ml-10 space-y-2">
              <Badge className="bg-green-50 text-green-700 border-green-300">
                ✅ Real jobs from LinkedIn, Indeed & more
              </Badge>
              <p className="text-sm text-gray-600">Company logos, actual descriptions, and direct apply links</p>
            </div>
          </div>

          {/* What You'll Get */}
          <div className="border-t pt-6 space-y-3">
            <h3 className="font-semibold text-lg">What You'll Get Access To:</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>LinkedIn jobs</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Indeed jobs</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Glassdoor jobs</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>ZipRecruiter jobs</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Company logos</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>20+ more platforms</span>
              </div>
            </div>
          </div>

          {/* Free Tier Info */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Free Tier Includes:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• 150 API calls per month</li>
              <li>• ~5 job searches per day</li>
              <li>• Perfect for development and testing</li>
              <li>• Upgrade anytime if needed ($9.99/mo for 1,500 calls)</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}