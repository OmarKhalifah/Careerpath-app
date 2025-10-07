import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check } from 'lucide-react';

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  color: string;
  features: string[];
}

const templates: ResumeTemplate[] = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean, contemporary design perfect for tech and creative roles',
    preview: 'A sleek layout with a colored sidebar and modern typography',
    color: 'bg-blue-500',
    features: ['Colored sidebar', 'Modern typography', 'Skills bars', 'Social links']
  },
  {
    id: 'classic',
    name: 'Classic Traditional',
    description: 'Traditional format ideal for conservative industries',
    preview: 'Professional black and white layout with clear sections',
    color: 'bg-gray-700',
    features: ['Traditional layout', 'Conservative styling', 'Clear sections', 'Easy to read']
  },
  {
    id: 'creative',
    name: 'Creative Designer',
    description: 'Eye-catching design for creative professionals',
    preview: 'Colorful and unique layout that stands out',
    color: 'bg-purple-500',
    features: ['Creative layout', 'Color accents', 'Portfolio section', 'Visual elements']
  },
  {
    id: 'minimalist',
    name: 'Minimalist Clean',
    description: 'Simple, clean design focusing on content',
    preview: 'Minimal design with plenty of white space',
    color: 'bg-green-500',
    features: ['Minimal design', 'Clean typography', 'Lots of whitespace', 'Content focused']
  },
  {
    id: 'executive',
    name: 'Executive Professional',
    description: 'Sophisticated design for senior-level positions',
    preview: 'Elegant layout with premium styling',
    color: 'bg-indigo-600',
    features: ['Executive styling', 'Premium look', 'Leadership focus', 'Achievement highlights']
  },
  {
    id: 'academic',
    name: 'Academic Research',
    description: 'Comprehensive format for academic and research positions',
    preview: 'Detailed layout with sections for publications and research',
    color: 'bg-amber-600',
    features: ['Publications section', 'Research focus', 'Detailed format', 'Academic styling']
  }
];

interface ResumeTemplateSelectorProps {
  selectedTemplate?: string;
  onSelectTemplate: (template: ResumeTemplate) => void;
  onContinue: () => void;
}

export function ResumeTemplateSelector({ 
  selectedTemplate, 
  onSelectTemplate, 
  onContinue 
}: ResumeTemplateSelectorProps) {
  const [selected, setSelected] = useState<string>(selectedTemplate || '');

  const handleSelect = (template: ResumeTemplate) => {
    setSelected(template.id);
    onSelectTemplate(template);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Resume Template</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Select a template that best fits your industry and personal style. You can customize colors and content later.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <Card 
            key={template.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selected === template.id 
                ? 'ring-2 ring-blue-500 shadow-lg' 
                : 'hover:shadow-md'
            }`}
            onClick={() => handleSelect(template)}
          >
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{template.name}</CardTitle>
                {selected === template.id && (
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Template Preview */}
              <div className="h-32 bg-gray-50 rounded-lg border flex items-center justify-center relative overflow-hidden">
                <div className={`w-8 h-full ${template.color} absolute left-0 top-0`}></div>
                <div className="flex-1 p-4 space-y-2">
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                  <div className="space-y-1">
                    <div className="h-1.5 bg-gray-200 rounded w-full"></div>
                    <div className="h-1.5 bg-gray-200 rounded w-4/5"></div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600">{template.description}</p>

              <div className="flex flex-wrap gap-1">
                {template.features.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center pt-6">
        <Button 
          onClick={onContinue}
          disabled={!selected}
          size="lg"
          className="px-8"
        >
          Continue with Selected Template
        </Button>
      </div>
    </div>
  );
}