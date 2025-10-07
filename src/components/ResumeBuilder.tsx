import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Plus, Trash2, Download, Eye, Save, ArrowLeft, Award } from 'lucide-react';
import { resumeApi } from '../utils/api';
import { ResumeTemplateSelector, ResumeTemplate } from './ResumeTemplateSelector';
import { ResumePreview } from './ResumeTemplates';
import { MonthYearPicker } from './MonthYearPicker';

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    summary: string;
  };
  experience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    currentlyWorking: boolean;
    description: string;
  }>;
  education: Array<{
    id: string;
    school: string;
    degree: string;
    graduationDate: string;
  }>;
  skills: string[];
  certifications: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string;
    description: string;
  }>;
}

interface ResumeBuilderProps {
  user: { id: string; name: string; email: string };
  accessToken: string;
}

export function ResumeBuilder({ user, accessToken }: ResumeBuilderProps) {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: user.name,
      email: user.email,
      phone: '',
      location: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    certifications: []
  });

  const [newSkill, setNewSkill] = useState('');
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate | null>(null);
  const [showTemplateSelector, setShowTemplateSelector] = useState(true);

  // Load resume data on component mount
  useEffect(() => {
    const loadResumeData = async () => {
      try {
        const response = await resumeApi.get(user.id, accessToken);
        if (response.resume) {
          const { templateId, ...resumeDataOnly } = response.resume;
          // Ensure certifications array exists and currentlyWorking flag for backward compatibility
          setResumeData({
            ...resumeDataOnly,
            certifications: resumeDataOnly.certifications || [],
            experience: (resumeDataOnly.experience || []).map((exp: any) => ({
              ...exp,
              currentlyWorking: exp.currentlyWorking || false
            }))
          });
          
          // Set the saved template or default
          const savedTemplateId = templateId || 'modern';
          const templates = [
            { id: 'modern', name: 'Modern Professional', description: 'Clean, contemporary design perfect for tech and creative roles', preview: 'A sleek layout with a colored sidebar and modern typography', color: 'bg-blue-500', features: ['Colored sidebar', 'Modern typography', 'Skills bars', 'Social links'] },
            { id: 'classic', name: 'Classic Traditional', description: 'Traditional format ideal for conservative industries', preview: 'Professional black and white layout with clear sections', color: 'bg-gray-700', features: ['Traditional layout', 'Conservative styling', 'Clear sections', 'Easy to read'] },
            { id: 'creative', name: 'Creative Designer', description: 'Eye-catching design for creative professionals', preview: 'Colorful and unique layout that stands out', color: 'bg-purple-500', features: ['Creative layout', 'Color accents', 'Portfolio section', 'Visual elements'] },
            { id: 'minimalist', name: 'Minimalist Clean', description: 'Simple, clean design focusing on content', preview: 'Minimal design with plenty of white space', color: 'bg-green-500', features: ['Minimal design', 'Clean typography', 'Lots of whitespace', 'Content focused'] },
            { id: 'executive', name: 'Executive Professional', description: 'Sophisticated design for senior-level positions', preview: 'Elegant layout with premium styling', color: 'bg-indigo-600', features: ['Executive styling', 'Premium look', 'Leadership focus', 'Achievement highlights'] },
            { id: 'academic', name: 'Academic Research', description: 'Comprehensive format for academic and research positions', preview: 'Detailed layout with sections for publications and research', color: 'bg-amber-600', features: ['Publications section', 'Research focus', 'Detailed format', 'Academic styling'] }
          ];
          
          const foundTemplate = templates.find(t => t.id === savedTemplateId) || templates[0];
          setSelectedTemplate(foundTemplate);
          
          // If user has existing resume data, skip template selection
          if (response.resume.personalInfo?.fullName || response.resume.experience?.length > 0) {
            setShowTemplateSelector(false);
          }
        }
      } catch (error) {
        console.log('Error loading resume:', error);
      } finally {
        setLoading(false);
      }
    };

    loadResumeData();
  }, [user.id, accessToken]);

  // Save resume data
  const saveResume = async () => {
    setSaving(true);
    try {
      const dataToSave = {
        ...resumeData,
        templateId: selectedTemplate?.id || 'modern'
      };
      await resumeApi.save(user.id, dataToSave, accessToken);
    } catch (error) {
      console.log('Error saving resume:', error);
    } finally {
      setSaving(false);
    }
  };

  // Download resume as PDF
  const downloadPDF = () => {
    setDownloading(true);
    
    try {
      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        alert('Please allow pop-ups to download the PDF');
        setDownloading(false);
        return;
      }

      // Get the resume preview element
      const resumeElement = document.getElementById('resume-preview');
      if (!resumeElement) {
        console.error('Resume preview element not found');
        setDownloading(false);
        return;
      }

      // Get all stylesheets content
      let styles = '';
      Array.from(document.styleSheets).forEach(styleSheet => {
        try {
          Array.from(styleSheet.cssRules || []).forEach(rule => {
            styles += rule.cssText + '\n';
          });
        } catch (e) {
          // Skip external stylesheets that we can't access
        }
      });

      // Create the print document
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${resumeData.personalInfo.fullName || 'Resume'}</title>
            <style>
              ${styles}
              
              /* Print-specific styles */
              @page {
                size: A4;
                margin: 0;
              }
              
              body {
                margin: 0;
                padding: 0;
                background: white;
              }
              
              @media print {
                body {
                  -webkit-print-color-adjust: exact;
                  print-color-adjust: exact;
                }
              }
            </style>
          </head>
          <body>
            ${resumeElement.innerHTML}
          </body>
        </html>
      `);
      
      printWindow.document.close();
      
      // Wait for content to load, then print
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.focus();
          printWindow.print();
          
          // Close the window after printing (user can cancel)
          setTimeout(() => {
            printWindow.close();
            setDownloading(false);
          }, 500);
        }, 250);
      };
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
      setDownloading(false);
    }
  };

  const addExperience = () => {
    const newExp = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      currentlyWorking: false,
      description: ''
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const addEducation = () => {
    const newEdu = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      graduationDate: ''
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const addCertification = () => {
    const newCert = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      date: '',
      description: ''
    };
    setResumeData(prev => ({
      ...prev,
      certifications: [...prev.certifications, newCert]
    }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleTemplateSelect = (template: ResumeTemplate) => {
    setSelectedTemplate(template);
  };

  const handleContinueFromTemplate = () => {
    setShowTemplateSelector(false);
  };

  const handleBackToTemplates = () => {
    setShowTemplateSelector(true);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Awards & Certifications' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  if (showTemplateSelector) {
    return (
      <div className="space-y-6">
        <ResumeTemplateSelector 
          selectedTemplate={selectedTemplate?.id}
          onSelectTemplate={handleTemplateSelect}
          onContinue={handleContinueFromTemplate}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            onClick={handleBackToTemplates}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Change Template
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Resume Builder</h2>
            {selectedTemplate && (
              <p className="text-sm text-gray-600">Using {selectedTemplate.name} template</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={saveResume} 
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Resume'}
          </Button>
          <Button 
            onClick={downloadPDF} 
            disabled={downloading}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            {downloading ? 'Generating PDF...' : 'Download PDF'}
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Editor */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex space-x-1 border-b">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeTab === 'personal' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input
                        value={resumeData.personalInfo.fullName}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, fullName: e.target.value }
                        }))}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        type="email"
                        value={resumeData.personalInfo.email}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, email: e.target.value }
                        }))}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input
                        value={resumeData.personalInfo.phone}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, phone: e.target.value }
                        }))}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Input
                        value={resumeData.personalInfo.location}
                        onChange={(e) => setResumeData(prev => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, location: e.target.value }
                        }))}
                        placeholder="New York, NY"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Professional Summary</Label>
                    <Textarea
                      value={resumeData.personalInfo.summary}
                      onChange={(e) => setResumeData(prev => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, summary: e.target.value }
                      }))}
                      placeholder="Brief summary of your professional background and goals..."
                      rows={4}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-4">
                  <Button onClick={addExperience} className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Experience
                  </Button>
                  {resumeData.experience.map((exp, index) => (
                    <Card key={exp.id}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Company</Label>
                            <Input 
                              value={exp.company}
                              onChange={(e) => {
                                const newExperience = [...resumeData.experience];
                                newExperience[index] = { ...exp, company: e.target.value };
                                setResumeData(prev => ({ ...prev, experience: newExperience }));
                              }}
                              placeholder="Company Name" 
                            />
                          </div>
                          <div>
                            <Label>Position</Label>
                            <Input 
                              value={exp.position}
                              onChange={(e) => {
                                const newExperience = [...resumeData.experience];
                                newExperience[index] = { ...exp, position: e.target.value };
                                setResumeData(prev => ({ ...prev, experience: newExperience }));
                              }}
                              placeholder="Job Title" 
                            />
                          </div>
                          <div>
                            <Label>Start Date</Label>
                            <MonthYearPicker
                              value={exp.startDate}
                              onChange={(value) => {
                                const newExperience = [...resumeData.experience];
                                newExperience[index] = { ...exp, startDate: value };
                                setResumeData(prev => ({ ...prev, experience: newExperience }));
                              }}
                              placeholder="Start date"
                            />
                          </div>
                          <div>
                            <Label>End Date</Label>
                            <div className={exp.currentlyWorking ? 'opacity-50 pointer-events-none' : ''}>
                              <MonthYearPicker
                                value={exp.currentlyWorking ? '' : exp.endDate}
                                onChange={(value) => {
                                  const newExperience = [...resumeData.experience];
                                  newExperience[index] = { ...exp, endDate: value };
                                  setResumeData(prev => ({ ...prev, experience: newExperience }));
                                }}
                                placeholder="End date"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id={`currently-working-${exp.id}`}
                            checked={exp.currentlyWorking || false}
                            onCheckedChange={(checked) => {
                              const newExperience = [...resumeData.experience];
                              newExperience[index] = { 
                                ...exp, 
                                currentlyWorking: checked === true,
                                endDate: checked ? '' : exp.endDate
                              };
                              setResumeData(prev => ({ ...prev, experience: newExperience }));
                            }}
                          />
                          <Label 
                            htmlFor={`currently-working-${exp.id}`}
                            className="text-sm font-normal cursor-pointer"
                          >
                            I currently work here
                          </Label>
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea 
                            value={exp.description}
                            onChange={(e) => {
                              const newExperience = [...resumeData.experience];
                              newExperience[index] = { ...exp, description: e.target.value };
                              setResumeData(prev => ({ ...prev, experience: newExperience }));
                            }}
                            placeholder="Describe your responsibilities and achievements..." 
                            rows={3} 
                          />
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setResumeData(prev => ({
                            ...prev,
                            experience: prev.experience.filter((_, i) => i !== index)
                          }))}
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-4">
                  <Button onClick={addEducation} className="flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Education
                  </Button>
                  {resumeData.education.map((edu, index) => (
                    <Card key={edu.id}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>School</Label>
                            <Input 
                              value={edu.school}
                              onChange={(e) => {
                                const newEducation = [...resumeData.education];
                                newEducation[index] = { ...edu, school: e.target.value };
                                setResumeData(prev => ({ ...prev, education: newEducation }));
                              }}
                              placeholder="University Name" 
                            />
                          </div>
                          <div>
                            <Label>Degree</Label>
                            <Input 
                              value={edu.degree}
                              onChange={(e) => {
                                const newEducation = [...resumeData.education];
                                newEducation[index] = { ...edu, degree: e.target.value };
                                setResumeData(prev => ({ ...prev, education: newEducation }));
                              }}
                              placeholder="Bachelor of Science" 
                            />
                          </div>
                          <div className="col-span-2">
                            <Label>Graduation Date</Label>
                            <MonthYearPicker
                              value={edu.graduationDate}
                              onChange={(value) => {
                                const newEducation = [...resumeData.education];
                                newEducation[index] = { ...edu, graduationDate: value };
                                setResumeData(prev => ({ ...prev, education: newEducation }));
                              }}
                              placeholder="Graduation date"
                            />
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setResumeData(prev => ({
                            ...prev,
                            education: prev.education.filter((_, i) => i !== index)
                          }))}
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add a skill..."
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <Button onClick={addSkill}>Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                      >
                        <span>{skill}</span>
                        <button
                          onClick={() => removeSkill(index)}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'certifications' && (
                <div className="space-y-4">
                  <Button onClick={addCertification} className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Add Award or Certification
                  </Button>
                  {resumeData.certifications.map((cert, index) => (
                    <Card key={cert.id}>
                      <CardContent className="pt-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Award/Certification Name</Label>
                            <Input 
                              value={cert.name}
                              onChange={(e) => {
                                const newCertifications = [...resumeData.certifications];
                                newCertifications[index] = { ...cert, name: e.target.value };
                                setResumeData(prev => ({ ...prev, certifications: newCertifications }));
                              }}
                              placeholder="AWS Certified Solutions Architect" 
                            />
                          </div>
                          <div>
                            <Label>Issuing Organization</Label>
                            <Input 
                              value={cert.issuer}
                              onChange={(e) => {
                                const newCertifications = [...resumeData.certifications];
                                newCertifications[index] = { ...cert, issuer: e.target.value };
                                setResumeData(prev => ({ ...prev, certifications: newCertifications }));
                              }}
                              placeholder="Amazon Web Services" 
                            />
                          </div>
                          <div className="col-span-2">
                            <Label>Date Received</Label>
                            <MonthYearPicker
                              value={cert.date}
                              onChange={(value) => {
                                const newCertifications = [...resumeData.certifications];
                                newCertifications[index] = { ...cert, date: value };
                                setResumeData(prev => ({ ...prev, certifications: newCertifications }));
                              }}
                              placeholder="Date received"
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Description (Optional)</Label>
                          <Textarea 
                            value={cert.description}
                            onChange={(e) => {
                              const newCertifications = [...resumeData.certifications];
                              newCertifications[index] = { ...cert, description: e.target.value };
                              setResumeData(prev => ({ ...prev, certifications: newCertifications }));
                            }}
                            placeholder="Add details about this award or certification..." 
                            rows={2} 
                          />
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => setResumeData(prev => ({
                            ...prev,
                            certifications: prev.certifications.filter((_, i) => i !== index)
                          }))}
                          className="flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="transform scale-50 origin-top-left w-[200%] h-[600px] overflow-hidden">
                <div id="resume-preview">
                  <ResumePreview 
                    data={resumeData} 
                    templateId={selectedTemplate?.id || 'modern'} 
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}