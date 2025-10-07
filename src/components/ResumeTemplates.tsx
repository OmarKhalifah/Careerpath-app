import { ResumeData } from './ResumeBuilder';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Mail, Phone, MapPin, Calendar, Building } from 'lucide-react';

interface ResumeTemplateProps {
  data: ResumeData;
  templateId: string;
}

export function ResumePreview({ data, templateId }: ResumeTemplateProps) {
  switch (templateId) {
    case 'modern':
      return <ModernTemplate data={data} />;
    case 'classic':
      return <ClassicTemplate data={data} />;
    case 'creative':
      return <CreativeTemplate data={data} />;
    case 'minimalist':
      return <MinimalistTemplate data={data} />;
    case 'executive':
      return <ExecutiveTemplate data={data} />;
    case 'academic':
      return <AcademicTemplate data={data} />;
    default:
      return <ModernTemplate data={data} />;
  }
}

function ModernTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border min-h-[800px]">
      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-1/3 bg-blue-600 text-white p-6 rounded-l-lg">
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold">{data.personalInfo.fullName || 'Your Name'}</h1>
              <p className="text-blue-100 mt-2">Professional</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4" />
                <span>{data.personalInfo.email || 'email@example.com'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4" />
                <span>{data.personalInfo.phone || '(555) 123-4567'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4" />
                <span>{data.personalInfo.location || 'City, State'}</span>
              </div>
            </div>

            {data.skills.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3 text-blue-100">Skills</h3>
                <div className="space-y-2">
                  {data.skills.map((skill, index) => (
                    <div key={index} className="text-sm">
                      <div className="flex justify-between mb-1">
                        <span>{skill}</span>
                      </div>
                      <div className="w-full bg-blue-800 rounded-full h-2">
                        <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Content */}
        <div className="w-2/3 p-6 space-y-6">
          {data.personalInfo.summary && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Professional Summary</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{data.personalInfo.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Experience</h3>
              <div className="space-y-4">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="border-l-2 border-blue-200 pl-4">
                    <h4 className="font-medium text-gray-800">{exp.position || 'Position'}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <Building className="w-3 h-3" />
                      <span>{exp.company || 'Company'}</span>
                      <Calendar className="w-3 h-3 ml-2" />
                      <span>
                        {exp.startDate} - {exp.currentlyWorking ? <span className="text-green-600 font-medium">Present</span> : (exp.endDate || 'Present')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.education.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Education</h3>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="font-medium text-gray-800">{edu.degree || 'Degree'}</h4>
                    <p className="text-sm text-gray-600">{edu.school || 'School'}</p>
                    <p className="text-xs text-gray-500">{edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.certifications && data.certifications.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Awards & Certifications</h3>
              <div className="space-y-3">
                {data.certifications.map((cert) => (
                  <div key={cert.id} className="border-l-2 border-blue-200 pl-4">
                    <h4 className="font-medium text-gray-800">{cert.name || 'Certification'}</h4>
                    <p className="text-sm text-gray-600">{cert.issuer || 'Issuing Organization'}</p>
                    <p className="text-xs text-gray-500">{cert.date}</p>
                    {cert.description && (
                      <p className="text-sm text-gray-600 mt-1">{cert.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ClassicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border min-h-[800px] font-serif">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center border-b-2 border-gray-800 pb-4">
          <h1 className="text-3xl font-bold text-gray-800">{data.personalInfo.fullName || 'Your Name'}</h1>
          <div className="flex justify-center items-center gap-4 mt-3 text-sm text-gray-600">
            <span>{data.personalInfo.email || 'email@example.com'}</span>
            <span>•</span>
            <span>{data.personalInfo.phone || '(555) 123-4567'}</span>
            <span>•</span>
            <span>{data.personalInfo.location || 'City, State'}</span>
          </div>
        </div>

        {data.personalInfo.summary && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-3 uppercase tracking-wide">Professional Summary</h2>
            <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
          </div>
        )}

        {data.experience.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">Professional Experience</h2>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-gray-800">{exp.position || 'Position'}</h3>
                    <span className="text-sm text-gray-600">{exp.startDate} - {exp.currentlyWorking ? 'Present' : (exp.endDate || 'Present')}</span>
                  </div>
                  <p className="font-medium text-gray-700 mb-2">{exp.company || 'Company'}</p>
                  <p className="text-gray-600 text-sm">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">Education</h2>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{edu.degree || 'Degree'}</h3>
                    <p className="text-gray-700">{edu.school || 'School'}</p>
                  </div>
                  <span className="text-sm text-gray-600">{edu.graduationDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.skills.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span key={index} className="text-gray-700 text-sm">
                  {skill}{index < data.skills.length - 1 ? ',' : ''}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.certifications && data.certifications.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-4 uppercase tracking-wide">Awards & Certifications</h2>
            <div className="space-y-3">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{cert.name || 'Certification'}</h3>
                    <p className="text-gray-700">{cert.issuer || 'Issuing Organization'}</p>
                    {cert.description && (
                      <p className="text-sm text-gray-600 mt-1">{cert.description}</p>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CreativeTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border min-h-[800px] relative overflow-hidden">
      {/* Creative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-200 to-cyan-200 rounded-full translate-y-12 -translate-x-12"></div>
      
      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {data.personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-gray-600 mt-2">Creative Professional</p>
          <div className="flex justify-center items-center gap-3 mt-3 text-sm">
            <Badge variant="outline">{data.personalInfo.email || 'email@example.com'}</Badge>
            <Badge variant="outline">{data.personalInfo.phone || '(555) 123-4567'}</Badge>
            <Badge variant="outline">{data.personalInfo.location || 'City, State'}</Badge>
          </div>
        </div>

        {data.personalInfo.summary && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
            <h2 className="text-lg font-semibold text-purple-800 mb-3">About Me</h2>
            <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {data.experience.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                Experience
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="bg-white p-4 rounded-lg border border-purple-100">
                    <h3 className="font-semibold text-gray-800">{exp.position || 'Position'}</h3>
                    <p className="text-purple-600 font-medium">{exp.company || 'Company'}</p>
                    <p className="text-xs text-gray-500 mb-2">{exp.startDate} - {exp.currentlyWorking ? 'Present' : (exp.endDate || 'Present')}</p>
                    <p className="text-sm text-gray-600">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-6">
            {data.education.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                  Education
                </h2>
                <div className="space-y-3">
                  {data.education.map((edu) => (
                    <div key={edu.id} className="bg-white p-4 rounded-lg border border-blue-100">
                      <h3 className="font-semibold text-gray-800">{edu.degree || 'Degree'}</h3>
                      <p className="text-blue-600">{edu.school || 'School'}</p>
                      <p className="text-xs text-gray-500">{edu.graduationDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.skills.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {data.skills.map((skill, index) => (
                    <Badge key={index} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {data.certifications && data.certifications.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"></div>
                  Awards & Certifications
                </h2>
                <div className="space-y-3">
                  {data.certifications.map((cert) => (
                    <div key={cert.id} className="bg-white p-4 rounded-lg border border-yellow-100">
                      <h3 className="font-semibold text-gray-800">{cert.name || 'Certification'}</h3>
                      <p className="text-orange-600">{cert.issuer || 'Issuing Organization'}</p>
                      <p className="text-xs text-gray-500">{cert.date}</p>
                      {cert.description && (
                        <p className="text-sm text-gray-600 mt-2">{cert.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MinimalistTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white p-12 rounded-lg shadow-sm border min-h-[800px]">
      <div className="max-w-2xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-light text-gray-900">{data.personalInfo.fullName || 'Your Name'}</h1>
          <div className="w-16 h-0.5 bg-gray-300 mx-auto"></div>
          <div className="space-y-1 text-gray-600">
            <p>{data.personalInfo.email || 'email@example.com'}</p>
            <p>{data.personalInfo.phone || '(555) 123-4567'}</p>
            <p>{data.personalInfo.location || 'City, State'}</p>
          </div>
        </div>

        {data.personalInfo.summary && (
          <div className="text-center">
            <p className="text-gray-700 leading-relaxed text-lg font-light max-w-xl mx-auto">
              {data.personalInfo.summary}
            </p>
          </div>
        )}

        {data.experience.length > 0 && (
          <div>
            <h2 className="text-2xl font-light text-gray-900 mb-8 text-center">Experience</h2>
            <div className="space-y-8">
              {data.experience.map((exp) => (
                <div key={exp.id} className="text-center">
                  <h3 className="text-xl font-medium text-gray-800 mb-1">{exp.position || 'Position'}</h3>
                  <p className="text-gray-600 mb-2">{exp.company || 'Company'}</p>
                  <p className="text-sm text-gray-500 mb-3">{exp.startDate} — {exp.currentlyWorking ? 'Present' : (exp.endDate || 'Present')}</p>
                  <p className="text-gray-600 font-light leading-relaxed max-w-lg mx-auto">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div>
            <h2 className="text-2xl font-light text-gray-900 mb-8 text-center">Education</h2>
            <div className="space-y-6">
              {data.education.map((edu) => (
                <div key={edu.id} className="text-center">
                  <h3 className="text-lg font-medium text-gray-800">{edu.degree || 'Degree'}</h3>
                  <p className="text-gray-600">{edu.school || 'School'}</p>
                  <p className="text-sm text-gray-500">{edu.graduationDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.skills.length > 0 && (
          <div className="text-center">
            <h2 className="text-2xl font-light text-gray-900 mb-6">Skills</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {data.skills.map((skill, index) => (
                <span key={index} className="text-gray-600 font-light">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.certifications && data.certifications.length > 0 && (
          <div>
            <h2 className="text-2xl font-light text-gray-900 mb-8 text-center">Awards & Certifications</h2>
            <div className="space-y-6">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="text-center">
                  <h3 className="text-lg font-medium text-gray-800">{cert.name || 'Certification'}</h3>
                  <p className="text-gray-600">{cert.issuer || 'Issuing Organization'}</p>
                  <p className="text-sm text-gray-500">{cert.date}</p>
                  {cert.description && (
                    <p className="text-gray-600 font-light mt-2 max-w-lg mx-auto">{cert.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ExecutiveTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border min-h-[800px]">
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b-4 border-indigo-600 pb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{data.personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-xl text-indigo-600 font-medium">Executive Leader</p>
          <div className="flex gap-6 mt-4 text-gray-600">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {data.personalInfo.email || 'email@example.com'}
            </span>
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {data.personalInfo.phone || '(555) 123-4567'}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              {data.personalInfo.location || 'City, State'}
            </span>
          </div>
        </div>

        {data.personalInfo.summary && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Executive Summary</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{data.personalInfo.summary}</p>
          </div>
        )}

        {data.experience.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Experience</h2>
            <div className="space-y-6">
              {data.experience.map((exp) => (
                <div key={exp.id} className="border-l-4 border-indigo-200 pl-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{exp.position || 'Position'}</h3>
                      <p className="text-lg text-indigo-600 font-semibold">{exp.company || 'Company'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-600 font-medium">{exp.startDate} - {exp.currentlyWorking ? 'Present' : (exp.endDate || 'Present')}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {data.education.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Education</h2>
              <div className="space-y-4">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="text-lg font-bold text-gray-800">{edu.degree || 'Degree'}</h3>
                    <p className="text-indigo-600 font-semibold">{edu.school || 'School'}</p>
                    <p className="text-gray-600">{edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.skills.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Core Competencies</h2>
              <div className="grid grid-cols-2 gap-2">
                {data.skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {data.certifications && data.certifications.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Awards & Certifications</h2>
            <div className="space-y-4">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="border-l-4 border-indigo-200 pl-6">
                  <h3 className="text-lg font-bold text-gray-800">{cert.name || 'Certification'}</h3>
                  <p className="text-indigo-600 font-semibold">{cert.issuer || 'Issuing Organization'}</p>
                  <p className="text-gray-600">{cert.date}</p>
                  {cert.description && (
                    <p className="text-gray-700 leading-relaxed mt-2">{cert.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AcademicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border min-h-[800px]">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center border-b pb-4">
          <h1 className="text-3xl font-bold text-gray-900">{data.personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-amber-700 font-semibold mt-1">Academic Researcher</p>
          <div className="flex justify-center gap-4 mt-3 text-sm text-gray-600">
            <span>{data.personalInfo.email || 'email@example.com'}</span>
            <span>|</span>
            <span>{data.personalInfo.phone || '(555) 123-4567'}</span>
            <span>|</span>
            <span>{data.personalInfo.location || 'City, State'}</span>
          </div>
        </div>

        {data.personalInfo.summary && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Research Interests</h2>
            <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
          </div>
        )}

        {data.education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Education</h2>
            <div className="space-y-3">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{edu.degree || 'Degree'}</h3>
                      <p className="text-amber-700">{edu.school || 'School'}</p>
                    </div>
                    <span className="text-sm text-gray-600">{edu.graduationDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.experience.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Academic Experience</h2>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-gray-800">{exp.position || 'Position'}</h3>
                    <span className="text-sm text-gray-600">{exp.startDate} - {exp.currentlyWorking ? 'Present' : (exp.endDate || 'Present')}</span>
                  </div>
                  <p className="text-amber-700 mb-2">{exp.company || 'Institution'}</p>
                  <p className="text-gray-600 text-sm">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {data.skills.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Technical Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <Badge key={index} variant="outline" className="border-amber-200 text-amber-800">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Publications</h2>
            <p className="text-sm text-gray-600 italic">Add your publications, research papers, and academic achievements here.</p>
          </div>
        </div>

        {data.certifications && data.certifications.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Awards & Certifications</h2>
            <div className="space-y-3">
              {data.certifications.map((cert) => (
                <div key={cert.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{cert.name || 'Certification'}</h3>
                      <p className="text-amber-700">{cert.issuer || 'Issuing Organization'}</p>
                      {cert.description && (
                        <p className="text-sm text-gray-600 mt-1">{cert.description}</p>
                      )}
                    </div>
                    <span className="text-sm text-gray-600">{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}