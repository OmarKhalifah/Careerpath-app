import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ExternalLink, Award, BookOpen, GraduationCap, Target, TrendingUp, CheckCircle, Clock, Star } from 'lucide-react';
import { resumeApi } from '../utils/api';

interface Certification {
  id: string;
  name: string;
  provider: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  cost: string;
  description: string;
  url: string;
  fields: string[];
}

interface Course {
  id: string;
  title: string;
  university: string;
  platform: string;
  duration: string;
  isFree: boolean;
  level: string;
  url: string;
  skills: string[];
  fields: string[];
}

interface LearningPath {
  id: string;
  title: string;
  field: string;
  description: string;
  certifications: string[];
  courses: string[];
  skills: string[];
}

const certifications: Certification[] = [
  // IT & Cybersecurity
  {
    id: 'comptia-a-plus',
    name: 'CompTIA A+',
    provider: 'CompTIA',
    level: 'Beginner',
    estimatedTime: '3-4 months',
    cost: '$246 per exam (2 exams)',
    description: 'Entry-level IT certification covering hardware, software, networking, and troubleshooting',
    url: 'https://www.comptia.org/certifications/a',
    fields: ['IT', 'Technical Support', 'Help Desk']
  },
  {
    id: 'comptia-network-plus',
    name: 'CompTIA Network+',
    provider: 'CompTIA',
    level: 'Intermediate',
    estimatedTime: '3-4 months',
    cost: '$358',
    description: 'Networking certification covering network infrastructure, operations, and security',
    url: 'https://www.comptia.org/certifications/network',
    fields: ['IT', 'Networking', 'System Administration']
  },
  {
    id: 'comptia-security-plus',
    name: 'CompTIA Security+',
    provider: 'CompTIA',
    level: 'Intermediate',
    estimatedTime: '4-6 months',
    cost: '$392',
    description: 'Cybersecurity certification covering threat management, cryptography, and security operations',
    url: 'https://www.comptia.org/certifications/security',
    fields: ['Cybersecurity', 'IT', 'Information Security']
  },
  {
    id: 'cissp',
    name: 'CISSP',
    provider: 'ISC2',
    level: 'Advanced',
    estimatedTime: '6-12 months',
    cost: '$749',
    description: 'Advanced cybersecurity certification for security professionals',
    url: 'https://www.isc2.org/Certifications/CISSP',
    fields: ['Cybersecurity', 'Information Security', 'Security Architecture']
  },
  {
    id: 'ceh',
    name: 'Certified Ethical Hacker (CEH)',
    provider: 'EC-Council',
    level: 'Intermediate',
    estimatedTime: '4-6 months',
    cost: '$1,199',
    description: 'Ethical hacking and penetration testing certification',
    url: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/',
    fields: ['Cybersecurity', 'Penetration Testing', 'Ethical Hacking']
  },

  // Cloud Computing
  {
    id: 'aws-cloud-practitioner',
    name: 'AWS Certified Cloud Practitioner',
    provider: 'Amazon Web Services',
    level: 'Beginner',
    estimatedTime: '1-2 months',
    cost: '$100',
    description: 'Foundational AWS cloud certification',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    fields: ['Cloud Computing', 'DevOps', 'Software Engineering']
  },
  {
    id: 'aws-solutions-architect',
    name: 'AWS Solutions Architect Associate',
    provider: 'Amazon Web Services',
    level: 'Intermediate',
    estimatedTime: '3-6 months',
    cost: '$150',
    description: 'AWS architecture and design certification',
    url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
    fields: ['Cloud Computing', 'Cloud Architecture', 'DevOps']
  },
  {
    id: 'azure-fundamentals',
    name: 'Microsoft Azure Fundamentals',
    provider: 'Microsoft',
    level: 'Beginner',
    estimatedTime: '1-2 months',
    cost: '$99',
    description: 'Azure cloud fundamentals certification',
    url: 'https://learn.microsoft.com/en-us/certifications/azure-fundamentals/',
    fields: ['Cloud Computing', 'Azure', 'DevOps']
  },
  {
    id: 'gcp-associate',
    name: 'Google Cloud Associate Engineer',
    provider: 'Google Cloud',
    level: 'Intermediate',
    estimatedTime: '3-4 months',
    cost: '$125',
    description: 'Google Cloud Platform engineering certification',
    url: 'https://cloud.google.com/certification/cloud-engineer',
    fields: ['Cloud Computing', 'DevOps', 'Google Cloud']
  },

  // Project Management
  {
    id: 'pmp',
    name: 'Project Management Professional (PMP)',
    provider: 'PMI',
    level: 'Advanced',
    estimatedTime: '6-12 months',
    cost: '$555',
    description: 'Leading project management certification',
    url: 'https://www.pmi.org/certifications/project-management-pmp',
    fields: ['Project Management', 'Program Management', 'Management']
  },
  {
    id: 'capm',
    name: 'Certified Associate in Project Management (CAPM)',
    provider: 'PMI',
    level: 'Beginner',
    estimatedTime: '3-4 months',
    cost: '$300',
    description: 'Entry-level project management certification',
    url: 'https://www.pmi.org/certifications/certified-associate-capm',
    fields: ['Project Management', 'Business Analysis']
  },

  // Data & Analytics
  {
    id: 'google-data-analytics',
    name: 'Google Data Analytics Certificate',
    provider: 'Google',
    level: 'Beginner',
    estimatedTime: '6 months',
    cost: 'Free (Coursera)',
    description: 'Professional data analytics certificate',
    url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
    fields: ['Data Analysis', 'Business Intelligence', 'Analytics']
  },
  {
    id: 'microsoft-power-bi',
    name: 'Microsoft Power BI Data Analyst',
    provider: 'Microsoft',
    level: 'Intermediate',
    estimatedTime: '3-4 months',
    cost: '$165',
    description: 'Power BI data visualization certification',
    url: 'https://learn.microsoft.com/en-us/certifications/power-bi-data-analyst-associate/',
    fields: ['Data Analysis', 'Business Intelligence', 'Data Visualization']
  },

  // Business & Finance
  {
    id: 'cfa-level-1',
    name: 'CFA Level I',
    provider: 'CFA Institute',
    level: 'Advanced',
    estimatedTime: '6-12 months',
    cost: '$1,450',
    description: 'Chartered Financial Analyst certification for investment professionals',
    url: 'https://www.cfainstitute.org/en/programs/cfa',
    fields: ['Finance', 'Financial Analysis', 'Investment Banking']
  },
  {
    id: 'cpa',
    name: 'Certified Public Accountant (CPA)',
    provider: 'AICPA',
    level: 'Advanced',
    estimatedTime: '12-18 months',
    cost: 'Varies by state',
    description: 'Professional accounting certification',
    url: 'https://www.aicpa.org/becomeacpa',
    fields: ['Accounting', 'Audit', 'Tax', 'Finance']
  },
  {
    id: 'cma',
    name: 'Certified Management Accountant (CMA)',
    provider: 'IMA',
    level: 'Advanced',
    estimatedTime: '12 months',
    cost: '$1,725',
    description: 'Management accounting and financial management certification',
    url: 'https://www.imanet.org/cma-certification',
    fields: ['Accounting', 'Financial Analysis', 'Management']
  },
  {
    id: 'frm',
    name: 'Financial Risk Manager (FRM)',
    provider: 'GARP',
    level: 'Advanced',
    estimatedTime: '12 months',
    cost: '$1,525',
    description: 'Risk management certification for financial professionals',
    url: 'https://www.garp.org/frm',
    fields: ['Finance', 'Risk Management', 'Financial Analysis']
  },
  {
    id: 'six-sigma-green-belt',
    name: 'Six Sigma Green Belt',
    provider: 'ASQ/IASSC',
    level: 'Intermediate',
    estimatedTime: '3-6 months',
    cost: '$295-$495',
    description: 'Process improvement and quality management certification',
    url: 'https://asq.org/cert/six-sigma-green-belt',
    fields: ['Operations Management', 'Quality Assurance', 'Project Management']
  },
  {
    id: 'six-sigma-black-belt',
    name: 'Six Sigma Black Belt',
    provider: 'ASQ/IASSC',
    level: 'Advanced',
    estimatedTime: '6-12 months',
    cost: '$495-$695',
    description: 'Advanced process improvement and leadership certification',
    url: 'https://asq.org/cert/six-sigma-black-belt',
    fields: ['Operations Management', 'Quality Engineering', 'Management']
  },

  // Marketing & Sales
  {
    id: 'google-ads',
    name: 'Google Ads Certification',
    provider: 'Google',
    level: 'Intermediate',
    estimatedTime: '1-2 months',
    cost: 'Free',
    description: 'Google Ads platform expertise certification',
    url: 'https://skillshop.withgoogle.com/googleads',
    fields: ['Digital Marketing', 'Marketing', 'SEO/SEM']
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics Certification',
    provider: 'Google',
    level: 'Beginner',
    estimatedTime: '1 month',
    cost: 'Free',
    description: 'Web analytics and data analysis certification',
    url: 'https://skillshop.withgoogle.com/analytics',
    fields: ['Digital Marketing', 'Analytics', 'Marketing']
  },
  {
    id: 'hubspot-inbound',
    name: 'HubSpot Inbound Marketing',
    provider: 'HubSpot Academy',
    level: 'Beginner',
    estimatedTime: '1 month',
    cost: 'Free',
    description: 'Inbound marketing methodology certification',
    url: 'https://academy.hubspot.com/courses/inbound-marketing',
    fields: ['Marketing', 'Digital Marketing', 'Content Marketing']
  },
  {
    id: 'hubspot-content',
    name: 'HubSpot Content Marketing',
    provider: 'HubSpot Academy',
    level: 'Beginner',
    estimatedTime: '1 month',
    cost: 'Free',
    description: 'Content marketing strategy and creation certification',
    url: 'https://academy.hubspot.com/courses/content-marketing',
    fields: ['Content Marketing', 'Marketing', 'Digital Marketing']
  },
  {
    id: 'facebook-blueprint',
    name: 'Meta Certified Digital Marketing Associate',
    provider: 'Meta',
    level: 'Intermediate',
    estimatedTime: '2-3 months',
    cost: '$150',
    description: 'Facebook and Instagram advertising certification',
    url: 'https://www.facebook.com/business/learn/certification',
    fields: ['Digital Marketing', 'Social Media Marketing', 'Marketing']
  },
  {
    id: 'hootsuite-social',
    name: 'Hootsuite Social Marketing',
    provider: 'Hootsuite',
    level: 'Beginner',
    estimatedTime: '1 month',
    cost: '$199',
    description: 'Social media marketing and management certification',
    url: 'https://education.hootsuite.com/pages/certification',
    fields: ['Social Media Marketing', 'Digital Marketing', 'Marketing']
  },

  // Design
  {
    id: 'adobe-certified-expert',
    name: 'Adobe Certified Expert (ACE)',
    provider: 'Adobe',
    level: 'Advanced',
    estimatedTime: '3-6 months',
    cost: '$180 per exam',
    description: 'Adobe Creative Cloud expert certification',
    url: 'https://learning.adobe.com/certification.html',
    fields: ['Graphic Design', 'Web Design', 'Video Editing']
  },
  {
    id: 'google-ux-design',
    name: 'Google UX Design Certificate',
    provider: 'Google',
    level: 'Beginner',
    estimatedTime: '6 months',
    cost: 'Free (Coursera)',
    description: 'User experience design professional certificate',
    url: 'https://www.coursera.org/professional-certificates/google-ux-design',
    fields: ['UX Design', 'UI Design', 'Product Design']
  },

  // Human Resources
  {
    id: 'shrm-cp',
    name: 'SHRM Certified Professional (SHRM-CP)',
    provider: 'SHRM',
    level: 'Intermediate',
    estimatedTime: '6-12 months',
    cost: '$425',
    description: 'HR professional certification',
    url: 'https://www.shrm.org/certification',
    fields: ['Human Resources', 'HR Management', 'Talent Acquisition']
  },
  {
    id: 'phr',
    name: 'Professional in Human Resources (PHR)',
    provider: 'HRCI',
    level: 'Intermediate',
    estimatedTime: '6-9 months',
    cost: '$495',
    description: 'HR operations and implementation certification',
    url: 'https://www.hrci.org/our-programs/our-certifications/phr',
    fields: ['Human Resources', 'HR Management']
  },

  // Healthcare
  {
    id: 'cphims',
    name: 'Certified Professional in Healthcare IT (CPHIMS)',
    provider: 'HIMSS',
    level: 'Advanced',
    estimatedTime: '6 months',
    cost: '$395',
    description: 'Healthcare information and management systems certification',
    url: 'https://www.himss.org/resources-certification/cphims',
    fields: ['Healthcare IT', 'Healthcare Administration', 'Healthcare']
  },
  {
    id: 'ccs',
    name: 'Certified Coding Specialist (CCS)',
    provider: 'AHIMA',
    level: 'Intermediate',
    estimatedTime: '6-12 months',
    cost: '$399',
    description: 'Medical coding certification',
    url: 'https://www.ahima.org/certification/ccs/',
    fields: ['Medical Coding', 'Healthcare', 'Healthcare Administration']
  },

  // Law
  {
    id: 'paralegal-cert',
    name: 'Paralegal Certificate',
    provider: 'NALA',
    level: 'Intermediate',
    estimatedTime: '6-12 months',
    cost: '$395',
    description: 'Professional paralegal certification',
    url: 'https://www.nala.org/certification',
    fields: ['Legal']
  },
  {
    id: 'legal-secretary',
    name: 'Certified Legal Secretary Specialist',
    provider: 'Legal Secretaries International',
    level: 'Beginner',
    estimatedTime: '3-6 months',
    cost: '$250',
    description: 'Legal administrative professional certification',
    url: 'https://www.legalsecretaries.org/',
    fields: ['Legal']
  },

  // Business - Additional
  {
    id: 'cbap',
    name: 'Certified Business Analysis Professional (CBAP)',
    provider: 'IIBA',
    level: 'Advanced',
    estimatedTime: '8-12 months',
    cost: '$450',
    description: 'Business analysis expertise certification',
    url: 'https://www.iiba.org/business-analysis-certifications/cbap/',
    fields: ['Business Analysis', 'Consulting']
  },
  {
    id: 'cfp',
    name: 'Certified Financial Planner (CFP)',
    provider: 'CFP Board',
    level: 'Advanced',
    estimatedTime: '18-24 months',
    cost: '$825',
    description: 'Financial planning certification',
    url: 'https://www.cfp.net/get-certified',
    fields: ['Finance', 'Financial Analysis']
  },
  {
    id: 'google-pm',
    name: 'Google Project Management Certificate',
    provider: 'Google',
    level: 'Beginner',
    estimatedTime: '6 months',
    cost: 'Free (Coursera)',
    description: 'Project management professional certificate',
    url: 'https://www.coursera.org/professional-certificates/google-project-management',
    fields: ['Project Management', 'Business Analysis']
  },
  {
    id: 'salesforce-admin',
    name: 'Salesforce Administrator',
    provider: 'Salesforce',
    level: 'Intermediate',
    estimatedTime: '3-6 months',
    cost: '$200',
    description: 'Salesforce CRM administration certification',
    url: 'https://trailhead.salesforce.com/credentials/administrator',
    fields: ['Sales', 'Business Development']
  },
  {
    id: 'tableau-desktop',
    name: 'Tableau Desktop Specialist',
    provider: 'Tableau',
    level: 'Beginner',
    estimatedTime: '2-3 months',
    cost: '$100',
    description: 'Data visualization and analytics certification',
    url: 'https://www.tableau.com/learn/certification/desktop-specialist',
    fields: ['Data Analysis', 'Business Analysis']
  },

  // Healthcare & Nursing - Additional
  {
    id: 'bls-certification',
    name: 'Basic Life Support (BLS)',
    provider: 'American Heart Association',
    level: 'Beginner',
    estimatedTime: '1 day',
    cost: '$60-$80',
    description: 'Basic life support and CPR certification',
    url: 'https://cpr.heart.org/en/courses/bls-course-options',
    fields: ['Nursing', 'Healthcare', 'Medical']
  },
  {
    id: 'acls-certification',
    name: 'Advanced Cardiovascular Life Support (ACLS)',
    provider: 'American Heart Association',
    level: 'Intermediate',
    estimatedTime: '2 days',
    cost: '$200-$300',
    description: 'Advanced cardiac life support certification',
    url: 'https://cpr.heart.org/en/courses/acls-course-options',
    fields: ['Nursing', 'Healthcare', 'Medical']
  },
  {
    id: 'cen',
    name: 'Certified Emergency Nurse (CEN)',
    provider: 'BCEN',
    level: 'Advanced',
    estimatedTime: '6-12 months',
    cost: '$370',
    description: 'Emergency nursing certification',
    url: 'https://www.bcen.org/CEN',
    fields: ['Nursing', 'Healthcare']
  },
  {
    id: 'nclex-rn',
    name: 'NCLEX-RN Exam Prep',
    provider: 'NCSBN',
    level: 'Advanced',
    estimatedTime: '3-6 months',
    cost: '$200',
    description: 'Registered Nurse licensure examination',
    url: 'https://www.ncsbn.org/nclex.htm',
    fields: ['Nursing']
  },

  // Engineering
  {
    id: 'pe-exam',
    name: 'Professional Engineer (PE) License',
    provider: 'NCEES',
    level: 'Advanced',
    estimatedTime: '6-12 months',
    cost: '$375',
    description: 'Professional engineering license',
    url: 'https://ncees.org/engineering/',
    fields: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering']
  },
  {
    id: 'eit-exam',
    name: 'Engineer in Training (EIT)',
    provider: 'NCEES',
    level: 'Beginner',
    estimatedTime: '3-6 months',
    cost: '$175',
    description: 'Fundamentals of Engineering exam certification',
    url: 'https://ncees.org/engineering/fe/',
    fields: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Chemical Engineering', 'Industrial Engineering']
  },
  {
    id: 'autocad-cert',
    name: 'Autodesk Certified Professional: AutoCAD',
    provider: 'Autodesk',
    level: 'Intermediate',
    estimatedTime: '3-4 months',
    cost: '$150',
    description: 'CAD design and drafting certification',
    url: 'https://www.autodesk.com/certification',
    fields: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering']
  },
  {
    id: 'solidworks-cert',
    name: 'Certified SOLIDWORKS Associate (CSWA)',
    provider: 'Dassault Systèmes',
    level: 'Beginner',
    estimatedTime: '2-3 months',
    cost: '$99',
    description: '3D CAD design certification',
    url: 'https://www.solidworks.com/certifications',
    fields: ['Mechanical Engineering', 'Industrial Engineering']
  },
  {
    id: 'leed-ap',
    name: 'LEED Accredited Professional',
    provider: 'USGBC',
    level: 'Advanced',
    estimatedTime: '6-9 months',
    cost: '$450',
    description: 'Green building and sustainable design certification',
    url: 'https://www.usgbc.org/credentials/leed-ap',
    fields: ['Civil Engineering']
  },

  // Arts & Design - Additional
  {
    id: 'figma-cert',
    name: 'Figma Professional Certificate',
    provider: 'Figma',
    level: 'Beginner',
    estimatedTime: '2 months',
    cost: 'Free',
    description: 'UI/UX design tool certification',
    url: 'https://www.figma.com/certification/',
    fields: ['UX Design', 'UI Design', 'Web Design']
  },
  {
    id: 'ncidq',
    name: 'NCIDQ Certificate',
    provider: 'Council for Interior Design Qualification',
    level: 'Advanced',
    estimatedTime: '12-24 months',
    cost: '$1,395',
    description: 'Professional interior design certification',
    url: 'https://www.cidq.org/ncidq-certificate',
    fields: ['Interior Design']
  },
  {
    id: 'animation-mentor',
    name: 'Animation Mentor Certificate',
    provider: 'Animation Mentor',
    level: 'Intermediate',
    estimatedTime: '12-18 months',
    cost: '$18,999',
    description: 'Professional character animation training',
    url: 'https://www.animationmentor.com/',
    fields: ['Animation']
  },
  {
    id: 'csm',
    name: 'Certified ScrumMaster (CSM)',
    provider: 'Scrum Alliance',
    level: 'Beginner',
    estimatedTime: '2 weeks',
    cost: '$995-$1,495',
    description: 'Agile and Scrum methodology certification',
    url: 'https://www.scrumalliance.org/get-certified/scrum-master-track/certified-scrummaster',
    fields: ['Project Management', 'Agile', 'Software Engineering']
  },
  {
    id: 'psm',
    name: 'Professional Scrum Master I (PSM I)',
    provider: 'Scrum.org',
    level: 'Beginner',
    estimatedTime: '1 month',
    cost: '$150',
    description: 'Professional Scrum Master certification',
    url: 'https://www.scrum.org/assessments/professional-scrum-master-i-certification',
    fields: ['Project Management', 'Agile', 'Software Engineering']
  },

  // IT Additional
  {
    id: 'cisco-ccna',
    name: 'Cisco CCNA',
    provider: 'Cisco',
    level: 'Intermediate',
    estimatedTime: '6 months',
    cost: '$300',
    description: 'Cisco networking associate certification',
    url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html',
    fields: ['Networking', 'IT']
  },
  {
    id: 'microsoft-azure-admin',
    name: 'Microsoft Azure Administrator',
    provider: 'Microsoft',
    level: 'Intermediate',
    estimatedTime: '3-4 months',
    cost: '$165',
    description: 'Azure cloud administration certification',
    url: 'https://learn.microsoft.com/en-us/certifications/azure-administrator/',
    fields: ['Cloud Computing', 'DevOps']
  },
  {
    id: 'terraform-associate',
    name: 'HashiCorp Terraform Associate',
    provider: 'HashiCorp',
    level: 'Intermediate',
    estimatedTime: '2-3 months',
    cost: '$70.50',
    description: 'Infrastructure as code certification',
    url: 'https://www.hashicorp.com/certification/terraform-associate',
    fields: ['Cloud Computing', 'DevOps']
  },
  {
    id: 'kubernetes-cka',
    name: 'Certified Kubernetes Administrator (CKA)',
    provider: 'CNCF',
    level: 'Advanced',
    estimatedTime: '3-6 months',
    cost: '$395',
    description: 'Kubernetes administration and orchestration certification',
    url: 'https://www.cncf.io/certification/cka/',
    fields: ['Cloud Computing', 'DevOps']
  },
  {
    id: 'aws-developer',
    name: 'AWS Certified Developer Associate',
    provider: 'Amazon Web Services',
    level: 'Intermediate',
    estimatedTime: '3-5 months',
    cost: '$150',
    description: 'AWS application development certification',
    url: 'https://aws.amazon.com/certification/certified-developer-associate/',
    fields: ['Cloud Computing', 'Software Engineering']
  },
  {
    id: 'azure-ai-engineer',
    name: 'Azure AI Engineer Associate',
    provider: 'Microsoft',
    level: 'Intermediate',
    estimatedTime: '3-4 months',
    cost: '$165',
    description: 'AI and machine learning on Azure certification',
    url: 'https://learn.microsoft.com/en-us/certifications/azure-ai-engineer/',
    fields: ['Artificial Intelligence', 'Machine Learning', 'Cloud Computing']
  },
  {
    id: 'python-pcep',
    name: 'PCEP – Certified Entry-Level Python Programmer',
    provider: 'Python Institute',
    level: 'Beginner',
    estimatedTime: '2-3 months',
    cost: '$59',
    description: 'Python programming fundamentals certification',
    url: 'https://pythoninstitute.org/pcep',
    fields: ['Software Engineering', 'Data Science']
  },
  {
    id: 'oracle-java',
    name: 'Oracle Certified Professional: Java SE Programmer',
    provider: 'Oracle',
    level: 'Intermediate',
    estimatedTime: '4-6 months',
    cost: '$245',
    description: 'Java programming certification',
    url: 'https://education.oracle.com/java-se-11-developer',
    fields: ['Software Engineering']
  },
  {
    id: 'databricks-associate',
    name: 'Databricks Certified Associate Developer',
    provider: 'Databricks',
    level: 'Intermediate',
    estimatedTime: '2-4 months',
    cost: '$200',
    description: 'Apache Spark and data engineering certification',
    url: 'https://www.databricks.com/learn/certification',
    fields: ['Data Engineering', 'Data Science']
  },
  {
    id: 'cloudera-data',
    name: 'Cloudera Certified Professional: Data Engineer',
    provider: 'Cloudera',
    level: 'Advanced',
    estimatedTime: '6 months',
    cost: '$400',
    description: 'Big data and data engineering certification',
    url: 'https://www.cloudera.com/about/training/certification.html',
    fields: ['Data Engineering', 'Data Science']
  }
];

const freeCourses: Course[] = [
  // Computer Science
  {
    id: 'cs50',
    title: 'CS50: Introduction to Computer Science',
    university: 'Harvard University',
    platform: 'edX',
    duration: '12 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.edx.org/cs50',
    skills: ['Programming', 'Algorithms', 'Data Structures'],
    fields: ['Software Engineering', 'Computer Science']
  },
  {
    id: 'mit-intro-cs',
    title: 'Introduction to Computer Science and Programming',
    university: 'MIT',
    platform: 'MIT OpenCourseWare',
    duration: '9 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/',
    skills: ['Python', 'Programming', 'Problem Solving'],
    fields: ['Software Engineering', 'Computer Science']
  },

  // Cybersecurity
  {
    id: 'cybersecurity-basics',
    title: 'Cybersecurity Basics',
    university: 'University of Washington',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/cybersecurity-basics',
    skills: ['Security', 'Network Security', 'Cryptography'],
    fields: ['Cybersecurity', 'IT', 'Information Security']
  },
  {
    id: 'intro-cybersecurity',
    title: 'Introduction to Cyber Security',
    university: 'New York University',
    platform: 'Coursera',
    duration: '8 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/intro-cyber-security',
    skills: ['Security Principles', 'Risk Management', 'Security Tools'],
    fields: ['Cybersecurity', 'Information Security']
  },

  // Cloud & DevOps
  {
    id: 'aws-fundamentals',
    title: 'AWS Fundamentals',
    university: 'Amazon Web Services',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/aws-fundamentals-going-cloud-native',
    skills: ['AWS', 'Cloud Computing', 'Cloud Architecture'],
    fields: ['Cloud Computing', 'DevOps']
  },
  {
    id: 'google-cloud-fundamentals',
    title: 'Google Cloud Platform Fundamentals',
    university: 'Google Cloud',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/gcp-fundamentals',
    skills: ['GCP', 'Cloud Services', 'Cloud Infrastructure'],
    fields: ['Cloud Computing', 'DevOps', 'Google Cloud']
  },

  // Data Science
  {
    id: 'python-data-science',
    title: 'Python for Data Science',
    university: 'University of Michigan',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/python-data-analysis',
    skills: ['Python', 'Pandas', 'Data Analysis'],
    fields: ['Data Science', 'Data Analysis', 'Analytics']
  },
  {
    id: 'machine-learning-stanford',
    title: 'Machine Learning',
    university: 'Stanford University',
    platform: 'Coursera',
    duration: '11 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/machine-learning',
    skills: ['Machine Learning', 'Neural Networks', 'AI'],
    fields: ['Data Science', 'Machine Learning', 'AI']
  },

  // Web Development
  {
    id: 'full-stack-open',
    title: 'Full Stack Open',
    university: 'University of Helsinki',
    platform: 'fullstackopen.com',
    duration: '12 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://fullstackopen.com/',
    skills: ['React', 'Node.js', 'MongoDB', 'GraphQL'],
    fields: ['Software Engineering', 'Web Development', 'Full Stack']
  },
  {
    id: 'web-development-duke',
    title: 'Programming Foundations with JavaScript, HTML and CSS',
    university: 'Duke University',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/duke-programming-web',
    skills: ['JavaScript', 'HTML', 'CSS'],
    fields: ['Web Development', 'Frontend Development']
  },

  // Networking
  {
    id: 'computer-networking',
    title: 'Computer Networking',
    university: 'Stanford University',
    platform: 'Stanford Online',
    duration: '10 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://online.stanford.edu/courses/cs144-introduction-computer-networking',
    skills: ['Networking', 'TCP/IP', 'Network Protocols'],
    fields: ['Networking', 'IT', 'System Administration']
  },

  // Project Management
  {
    id: 'project-management-google',
    title: 'Google Project Management Certificate',
    university: 'Google',
    platform: 'Coursera',
    duration: '6 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/professional-certificates/google-project-management',
    skills: ['Project Management', 'Agile', 'Scrum'],
    fields: ['Project Management', 'Program Management']
  },

  // Business & Finance
  {
    id: 'financial-markets',
    title: 'Financial Markets',
    university: 'Yale University',
    platform: 'Coursera',
    duration: '7 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/financial-markets-global',
    skills: ['Finance', 'Investment', 'Risk Management'],
    fields: ['Finance', 'Investment Banking', 'Financial Analysis']
  },
  {
    id: 'intro-corporate-finance',
    title: 'Introduction to Corporate Finance',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/wharton-finance',
    skills: ['Corporate Finance', 'Financial Analysis', 'Valuation'],
    fields: ['Finance', 'Accounting', 'Financial Analysis']
  },
  {
    id: 'business-foundations',
    title: 'Business Foundations Specialization',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '5 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/specializations/wharton-business-foundations',
    skills: ['Marketing', 'Finance', 'Operations', 'Strategy'],
    fields: ['Business Analysis', 'Management', 'Strategy']
  },
  {
    id: 'accounting-fundamentals',
    title: 'Introduction to Financial Accounting',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/wharton-accounting',
    skills: ['Accounting', 'Financial Statements', 'Analysis'],
    fields: ['Accounting', 'Finance', 'Audit']
  },

  // Marketing & Digital Marketing
  {
    id: 'digital-marketing-illinois',
    title: 'Digital Marketing Specialization',
    university: 'University of Illinois',
    platform: 'Coursera',
    duration: '7 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/digital-marketing',
    skills: ['Digital Marketing', 'Social Media', 'Analytics', '3D Printing'],
    fields: ['Digital Marketing', 'Marketing', 'Social Media Marketing']
  },
  {
    id: 'marketing-analytics',
    title: 'Marketing Analytics',
    university: 'University of Virginia',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/uva-darden-market-analytics',
    skills: ['Marketing Analytics', 'Data Analysis', 'Marketing Strategy'],
    fields: ['Marketing', 'Data Analysis', 'Analytics']
  },
  {
    id: 'seo-fundamentals',
    title: 'SEO Fundamentals',
    university: 'UC Davis',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/seo-fundamentals',
    skills: ['SEO', 'Search Marketing', 'Content Strategy'],
    fields: ['SEO/SEM', 'Digital Marketing', 'Marketing']
  },

  // Design & UX
  {
    id: 'interaction-design',
    title: 'Interaction Design Specialization',
    university: 'UC San Diego',
    platform: 'Coursera',
    duration: '8 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/specializations/interaction-design',
    skills: ['UX Design', 'Prototyping', 'User Research'],
    fields: ['UX Design', 'UI Design', 'Product Design']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design Specialization',
    university: 'CalArts',
    platform: 'Coursera',
    duration: '6 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/specializations/graphic-design',
    skills: ['Graphic Design', 'Typography', 'Image Making'],
    fields: ['Graphic Design', 'Design', 'Visual Design']
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design Specialization',
    university: 'CalArts',
    platform: 'Coursera',
    duration: '4 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/specializations/ui-ux-design',
    skills: ['UI Design', 'UX Design', 'Visual Design'],
    fields: ['UI Design', 'UX Design', 'Web Design']
  },

  // Data Science & AI
  {
    id: 'data-science-ibm',
    title: 'IBM Data Science Professional Certificate',
    university: 'IBM',
    platform: 'Coursera',
    duration: '11 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
    skills: ['Python', 'Data Analysis', 'Machine Learning', 'SQL'],
    fields: ['Data Science', 'Data Analysis', 'Machine Learning']
  },
  {
    id: 'ai-for-everyone',
    title: 'AI For Everyone',
    university: 'DeepLearning.AI',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/ai-for-everyone',
    skills: ['AI', 'Machine Learning', 'AI Strategy'],
    fields: ['Artificial Intelligence', 'Machine Learning', 'Data Science']
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning Specialization',
    university: 'DeepLearning.AI',
    platform: 'Coursera',
    duration: '5 months',
    isFree: true,
    level: 'Advanced',
    url: 'https://www.coursera.org/specializations/deep-learning',
    skills: ['Deep Learning', 'Neural Networks', 'TensorFlow'],
    fields: ['Machine Learning', 'Artificial Intelligence', 'Data Science']
  },
  {
    id: 'applied-data-science-python',
    title: 'Applied Data Science with Python',
    university: 'University of Michigan',
    platform: 'Coursera',
    duration: '5 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/data-science-python',
    skills: ['Python', 'Data Visualization', 'Machine Learning'],
    fields: ['Data Science', 'Data Analysis', 'Python']
  },

  // Mobile Development
  {
    id: 'ios-development',
    title: 'iOS App Development with Swift',
    university: 'University of Toronto',
    platform: 'Coursera',
    duration: '4 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/app-development',
    skills: ['Swift', 'iOS', 'Mobile Development'],
    fields: ['Mobile Development', 'Software Engineering', 'iOS Development']
  },
  {
    id: 'android-development',
    title: 'Android App Development',
    university: 'Vanderbilt University',
    platform: 'Coursera',
    duration: '6 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/android-app-development',
    skills: ['Android', 'Java', 'Kotlin', 'Mobile Development'],
    fields: ['Mobile Development', 'Software Engineering', 'Android Development']
  },

  // Blockchain & Cryptocurrency
  {
    id: 'blockchain-basics',
    title: 'Blockchain Basics',
    university: 'University at Buffalo',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/blockchain-basics',
    skills: ['Blockchain', 'Cryptocurrency', 'Distributed Systems'],
    fields: ['Blockchain', 'Software Engineering', 'Finance']
  },

  // HR & Organizational Behavior
  {
    id: 'organizational-behavior',
    title: 'Organizational Behavior',
    university: 'IESE Business School',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/organizational-behavior',
    skills: ['Leadership', 'Team Management', 'Organizational Development'],
    fields: ['Human Resources', 'Management', 'Organizational Development']
  },
  {
    id: 'hr-analytics',
    title: 'People Analytics',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/wharton-people-analytics',
    skills: ['HR Analytics', 'Data Analysis', 'People Management'],
    fields: ['Human Resources', 'Analytics', 'HR Management']
  },

  // Supply Chain & Operations
  {
    id: 'supply-chain-fundamentals',
    title: 'Supply Chain Fundamentals',
    university: 'MIT',
    platform: 'edX',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.edx.org/learn/supply-chain-management/massachusetts-institute-of-technology-supply-chain-fundamentals',
    skills: ['Supply Chain', 'Logistics', 'Operations'],
    fields: ['Supply Chain Management', 'Operations Management', 'Logistics']
  },
  {
    id: 'operations-management',
    title: 'Operations Management',
    university: 'University of Illinois',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/operations-management',
    skills: ['Operations', 'Process Management', 'Quality Control'],
    fields: ['Operations Management', 'Manufacturing', 'Quality Engineering']
  },

  // Communication & Writing
  {
    id: 'business-writing',
    title: 'Business Writing',
    university: 'University of Colorado Boulder',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/writing-for-business',
    skills: ['Business Writing', 'Communication', 'Professional Writing'],
    fields: ['Communications', 'Content Writing', 'Business Analysis']
  },
  {
    id: 'technical-writing',
    title: 'Technical Writing',
    university: 'Moscow Institute of Physics and Technology',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/technical-writing',
    skills: ['Technical Writing', 'Documentation', 'Communication'],
    fields: ['Technical Writing', 'Communications', 'Content Writing']
  },

  // Healthcare
  {
    id: 'healthcare-analytics',
    title: 'Healthcare Analytics',
    university: 'Georgia Tech',
    platform: 'edX',
    duration: '6 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.edx.org/learn/health-care/georgia-institute-of-technology-introduction-to-healthcare',
    skills: ['Healthcare Analytics', 'Data Analysis', 'Healthcare Systems'],
    fields: ['Healthcare', 'Healthcare Administration', 'Analytics']
  },
  {
    id: 'public-health',
    title: 'Introduction to Public Health',
    university: 'Johns Hopkins University',
    platform: 'Coursera',
    duration: '6 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/public-health',
    skills: ['Public Health', 'Epidemiology', 'Health Policy'],
    fields: ['Healthcare', 'Public Health', 'Healthcare Administration']
  },

  // Legal & Compliance
  {
    id: 'contract-law',
    title: 'Contract Law',
    university: 'Harvard University',
    platform: 'edX',
    duration: '12 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.edx.org/learn/contract-law',
    skills: ['Contract Law', 'Legal Writing', 'Negotiation'],
    fields: ['Legal', 'Contract Management', 'Compliance']
  },

  // Real Estate
  {
    id: 'real-estate-finance',
    title: 'Real Estate Finance and Investment',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/real-estate-finance-investment',
    skills: ['Real Estate Finance', 'Investment Analysis', 'Property Valuation'],
    fields: ['Real Estate', 'Finance', 'Real Estate Development']
  },

  // E-commerce
  {
    id: 'ecommerce-fundamentals',
    title: 'E-Commerce Essentials',
    university: 'University of Maryland',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/ecommerce',
    skills: ['E-commerce', 'Digital Marketing', 'Online Business'],
    fields: ['E-commerce', 'Retail', 'Digital Marketing']
  },

  // Additional Business Courses
  {
    id: 'financial-accounting',
    title: 'Introduction to Financial Accounting',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/wharton-accounting',
    skills: ['Accounting', 'Financial Statements', 'Bookkeeping'],
    fields: ['Accounting', 'Finance']
  },
  {
    id: 'corporate-finance',
    title: 'Introduction to Corporate Finance',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/wharton-finance',
    skills: ['Corporate Finance', 'Valuation', 'Capital Budgeting'],
    fields: ['Finance', 'Financial Analysis', 'Investment Banking']
  },
  {
    id: 'intro-marketing',
    title: 'Introduction to Marketing',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/wharton-marketing',
    skills: ['Marketing Strategy', 'Branding', 'Customer Analysis'],
    fields: ['Marketing', 'Business Development']
  },
  {
    id: 'strategic-management',
    title: 'Strategic Management and Innovation',
    university: 'Copenhagen Business School',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/strategic-management',
    skills: ['Strategy', 'Innovation', 'Competitive Analysis'],
    fields: ['Consulting', 'Management Consulting', 'Business Development']
  },
  {
    id: 'entrepreneurship-basics',
    title: 'Entrepreneurship Specialization',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '6 months',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/specializations/wharton-entrepreneurship',
    skills: ['Entrepreneurship', 'Business Planning', 'Startup Strategy'],
    fields: ['Entrepreneurship', 'Business Development']
  },
  {
    id: 'hr-analytics',
    title: 'People Analytics',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/wharton-people-analytics',
    skills: ['HR Analytics', 'Workforce Planning', 'Data-Driven HR'],
    fields: ['Human Resources', 'Business Analysis']
  },
  {
    id: 'sales-training',
    title: 'Salesmanship: Techniques and Strategies',
    university: 'Northwestern University',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/sales-training-techniques',
    skills: ['Sales Techniques', 'Negotiation', 'Customer Relations'],
    fields: ['Sales', 'Business Development']
  },

  // Additional IT & Technology Courses
  {
    id: 'full-stack-web-dev',
    title: 'Full-Stack Web Development',
    university: 'Hong Kong University',
    platform: 'Coursera',
    duration: '6 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/full-stack-react',
    skills: ['React', 'Node.js', 'MongoDB', 'Full Stack'],
    fields: ['Software Engineering']
  },
  {
    id: 'algorithms-princeton',
    title: 'Algorithms, Part I',
    university: 'Princeton University',
    platform: 'Coursera',
    duration: '6 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/algorithms-part1',
    skills: ['Algorithms', 'Data Structures', 'Java'],
    fields: ['Software Engineering']
  },
  {
    id: 'tensorflow-deeplearning',
    title: 'TensorFlow for Deep Learning',
    university: 'DeepLearning.AI',
    platform: 'Coursera',
    duration: '4 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/tensorflow-in-practice',
    skills: ['TensorFlow', 'Deep Learning', 'Neural Networks'],
    fields: ['Artificial Intelligence', 'Machine Learning', 'Data Science']
  },
  {
    id: 'sql-databases',
    title: 'SQL for Data Science',
    university: 'UC Davis',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/sql-for-data-science',
    skills: ['SQL', 'Database Management', 'Data Querying'],
    fields: ['Data Analysis', 'Data Engineering', 'Software Engineering']
  },
  {
    id: 'docker-kubernetes',
    title: 'Docker and Kubernetes',
    university: 'Google Cloud',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/google-kubernetes-engine',
    skills: ['Docker', 'Kubernetes', 'Container Orchestration'],
    fields: ['DevOps', 'Cloud Computing']
  },
  {
    id: 'network-security',
    title: 'Network Security & Database Vulnerabilities',
    university: 'University of Colorado',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/network-security-database-vulnerabilities',
    skills: ['Network Security', 'Firewalls', 'Vulnerability Assessment'],
    fields: ['Cybersecurity', 'Networking', 'IT']
  },
  {
    id: 'data-structures-algorithms',
    title: 'Data Structures and Algorithms Specialization',
    university: 'UC San Diego',
    platform: 'Coursera',
    duration: '6 months',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/specializations/data-structures-algorithms',
    skills: ['Algorithms', 'Data Structures', 'Problem Solving'],
    fields: ['Software Engineering']
  },

  // Engineering Courses
  {
    id: 'intro-mechanical-engineering',
    title: 'Introduction to Mechanical Engineering',
    university: 'Georgia Tech',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/introduction-to-mechanical-engineering',
    skills: ['Mechanics', 'Thermodynamics', 'Materials'],
    fields: ['Mechanical Engineering']
  },
  {
    id: 'circuits-electronics',
    title: 'Circuits and Electronics',
    university: 'MIT',
    platform: 'edX',
    duration: '14 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.edx.org/course/circuits-and-electronics',
    skills: ['Circuit Analysis', 'Electronics', 'Signal Processing'],
    fields: ['Electrical Engineering']
  },
  {
    id: 'civil-engineering-intro',
    title: 'Introduction to Civil Engineering',
    university: 'Delft University',
    platform: 'edX',
    duration: '6 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.edx.org/course/introduction-to-civil-engineering',
    skills: ['Structural Analysis', 'Construction', 'Infrastructure'],
    fields: ['Civil Engineering']
  },
  {
    id: 'statics-mechanics',
    title: 'Engineering Statics',
    university: 'Georgia Tech',
    platform: 'edX',
    duration: '8 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.edx.org/course/engineering-statics',
    skills: ['Statics', 'Mechanics', 'Force Analysis'],
    fields: ['Mechanical Engineering', 'Civil Engineering']
  },
  {
    id: 'autocad-basics',
    title: 'AutoCAD Essentials',
    university: 'Autodesk',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/autocad',
    skills: ['AutoCAD', 'CAD Design', 'Technical Drawing'],
    fields: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering']
  },
  {
    id: 'materials-science',
    title: 'Introduction to Materials Science',
    university: 'Georgia Tech',
    platform: 'Coursera',
    duration: '6 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/material-science-engineering',
    skills: ['Materials Science', 'Material Properties', 'Engineering Materials'],
    fields: ['Mechanical Engineering', 'Chemical Engineering', 'Civil Engineering']
  },

  // Healthcare & Nursing Courses
  {
    id: 'anatomy-physiology',
    title: 'Anatomy and Physiology',
    university: 'University of Michigan',
    platform: 'Coursera',
    duration: '8 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/anatomy',
    skills: ['Human Anatomy', 'Physiology', 'Medical Terminology'],
    fields: ['Nursing', 'Healthcare', 'Medical']
  },
  {
    id: 'patient-safety',
    title: 'Patient Safety',
    university: 'Johns Hopkins University',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/patient-safety',
    skills: ['Patient Safety', 'Quality Improvement', 'Healthcare Systems'],
    fields: ['Nursing', 'Healthcare', 'Healthcare Administration']
  },
  {
    id: 'clinical-research',
    title: 'Introduction to Clinical Research',
    university: 'Vanderbilt University',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/clinical-research',
    skills: ['Clinical Research', 'Research Methods', 'Medical Ethics'],
    fields: ['Medical', 'Healthcare', 'Nursing']
  },
  {
    id: 'pharmacology',
    title: 'Introduction to Pharmacology',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/pharmacology',
    skills: ['Pharmacology', 'Drug Mechanisms', 'Medication Safety'],
    fields: ['Nursing', 'Medical', 'Healthcare']
  },
  {
    id: 'healthcare-systems',
    title: 'Understanding the US Healthcare System',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/healthcare-system',
    skills: ['Healthcare Policy', 'Healthcare Economics', 'Health Systems'],
    fields: ['Healthcare Administration', 'Healthcare']
  },
  {
    id: 'medical-terminology',
    title: 'Medical Terminology',
    university: 'Rice University',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/medical-terminology',
    skills: ['Medical Terminology', 'Anatomy', 'Clinical Documentation'],
    fields: ['Nursing', 'Healthcare', 'Medical']
  },

  // Arts & Design Courses
  {
    id: 'digital-illustration',
    title: 'Digital Illustration for Beginners',
    university: 'CalArts',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/digital-illustration',
    skills: ['Digital Art', 'Illustration', 'Drawing'],
    fields: ['Illustration', 'Graphic Design']
  },
  {
    id: '3d-modeling-blender',
    title: '3D Modeling with Blender',
    university: 'LinkedIn Learning',
    platform: 'LinkedIn',
    duration: '6 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.linkedin.com/learning/blender-essential-training',
    skills: ['3D Modeling', 'Blender', 'Animation'],
    fields: ['Animation', 'Graphic Design']
  },
  {
    id: 'web-design-responsive',
    title: 'Responsive Website Basics',
    university: 'University of London',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/website-coding',
    skills: ['HTML', 'CSS', 'Responsive Design'],
    fields: ['Web Design', 'UX Design']
  },
  {
    id: 'interior-design-basics',
    title: 'Introduction to Interior Design',
    university: 'Parsons School of Design',
    platform: 'Coursera',
    duration: '6 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/interior-design',
    skills: ['Space Planning', 'Color Theory', 'Design Principles'],
    fields: ['Interior Design']
  },
  {
    id: 'adobe-photoshop',
    title: 'Adobe Photoshop Masterclass',
    university: 'LinkedIn Learning',
    platform: 'LinkedIn',
    duration: '8 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.linkedin.com/learning/photoshop-essential-training',
    skills: ['Photoshop', 'Photo Editing', 'Digital Design'],
    fields: ['Graphic Design', 'Illustration', 'Web Design']
  },
  {
    id: 'ux-research-methods',
    title: 'UX Research Methods',
    university: 'University of Michigan',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/ux-research',
    skills: ['User Research', 'Usability Testing', 'Research Methods'],
    fields: ['UX Design']
  },

  // Law Courses
  {
    id: 'intro-law',
    title: 'Introduction to American Law',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '6 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/american-law',
    skills: ['Legal Principles', 'Constitutional Law', 'Legal Systems'],
    fields: ['Legal']
  },
  {
    id: 'contract-law',
    title: 'Introduction to Contract Law',
    university: 'Yale University',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/contracts',
    skills: ['Contract Law', 'Legal Writing', 'Negotiation'],
    fields: ['Legal']
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property Law and Policy',
    university: 'University of Pennsylvania',
    platform: 'Coursera',
    duration: '5 weeks',
    isFree: true,
    level: 'Intermediate',
    url: 'https://www.coursera.org/learn/intellectual-property',
    skills: ['IP Law', 'Patents', 'Trademarks', 'Copyright'],
    fields: ['Legal']
  },
  {
    id: 'legal-research',
    title: 'Legal Research and Writing',
    university: 'Wesleyan University',
    platform: 'Coursera',
    duration: '4 weeks',
    isFree: true,
    level: 'Beginner',
    url: 'https://www.coursera.org/learn/legal-research',
    skills: ['Legal Research', 'Legal Writing', 'Case Analysis'],
    fields: ['Legal']
  }
];

interface SkillDevelopmentProps {
  user: { id: string; name: string; email: string };
  accessToken: string;
}

export function SkillDevelopment({ user, accessToken }: SkillDevelopmentProps) {
  const [selectedField, setSelectedField] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [userField, setUserField] = useState<string>('');
  const [loading, setLoading] = useState(true);

  // Detect user's field from their resume
  useEffect(() => {
    const detectUserField = async () => {
      try {
        const response = await resumeApi.get(user.id, accessToken);
        if (response.resume) {
          // Analyze experience and skills to determine field
          const skills = response.resume.skills || [];
          const experience = response.resume.experience || [];
          
          const field = detectFieldFromResume(skills, experience);
          setUserField(field);
          setSelectedField(field);
        }
      } catch (error) {
        console.log('Error loading resume:', error);
      } finally {
        setLoading(false);
      }
    };

    detectUserField();
  }, [user.id, accessToken]);

  const detectFieldFromResume = (skills: string[], experience: any[]): string => {
    const skillsLower = skills.map(s => s.toLowerCase());
    
    // Check for IT/Technology
    if (skillsLower.some(s => ['security', 'firewall', 'penetration', 'cissp', 'comptia'].includes(s))) {
      return 'Cybersecurity';
    }
    if (skillsLower.some(s => ['aws', 'azure', 'gcp', 'cloud', 'kubernetes', 'docker'].includes(s))) {
      return 'Cloud Computing';
    }
    if (skillsLower.some(s => ['python', 'pandas', 'machine learning', 'data analysis', 'sql'].includes(s))) {
      return 'Data Science';
    }
    if (skillsLower.some(s => ['react', 'javascript', 'html', 'css', 'frontend', 'backend'].includes(s))) {
      return 'Software Engineering';
    }
    if (skillsLower.some(s => ['network', 'cisco', 'routing', 'switching', 'tcp/ip'].includes(s))) {
      return 'Networking';
    }
    
    // Check for Business
    if (skillsLower.some(s => ['accounting', 'finance', 'marketing', 'sales', 'business'].includes(s))) {
      return 'Business Analysis';
    }
    
    // Check for Engineering
    if (skillsLower.some(s => ['engineering', 'cad', 'autocad', 'solidworks', 'matlab'].includes(s))) {
      return 'Mechanical Engineering';
    }
    
    // Check for Healthcare/Nursing
    if (skillsLower.some(s => ['nursing', 'healthcare', 'medical', 'patient care', 'clinical'].includes(s))) {
      return 'Nursing';
    }
    
    // Check for Arts/Design
    if (skillsLower.some(s => ['design', 'photoshop', 'illustrator', 'figma', 'sketch', 'ux', 'ui'].includes(s))) {
      return 'UX Design';
    }
    
    // Check for Law
    if (skillsLower.some(s => ['legal', 'law', 'attorney', 'paralegal', 'litigation'].includes(s))) {
      return 'Legal';
    }
    
    // Check experience titles
    const titles = experience.map(e => (e.position || '').toLowerCase());
    if (titles.some(t => t.includes('project manager') || t.includes('program manager'))) {
      return 'Project Management';
    }
    if (titles.some(t => t.includes('nurse') || t.includes('healthcare') || t.includes('medical'))) {
      return 'Nursing';
    }
    if (titles.some(t => t.includes('engineer'))) {
      return 'Mechanical Engineering';
    }
    if (titles.some(t => t.includes('designer') || t.includes('artist'))) {
      return 'UX Design';
    }
    if (titles.some(t => t.includes('attorney') || t.includes('lawyer') || t.includes('legal'))) {
      return 'Legal';
    }
    
    return 'all';
  };

  const allFields = [
    'all',
    // Business
    'Accounting',
    'Business Analysis',
    'Business Development',
    'Consulting',
    'Entrepreneurship',
    'Finance',
    'Financial Analysis',
    'Human Resources',
    'Investment Banking',
    'Management Consulting',
    'Marketing',
    'Operations Management',
    'Project Management',
    'Sales',
    // IT & Technology
    'Artificial Intelligence',
    'Cloud Computing',
    'Cybersecurity',
    'Data Analysis',
    'Data Engineering',
    'Data Science',
    'DevOps',
    'IT',
    'Machine Learning',
    'Networking',
    'Software Engineering',
    // Engineering
    'Chemical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Industrial Engineering',
    'Mechanical Engineering',
    // Healthcare & Nursing
    'Healthcare',
    'Healthcare Administration',
    'Medical',
    'Nursing',
    // Arts & Design
    'Animation',
    'Graphic Design',
    'Illustration',
    'Interior Design',
    'UX Design',
    'Web Design',
    // Law
    'Legal'
  ];

  const filteredCertifications = certifications.filter(cert => {
    const matchesField = selectedField === 'all' || cert.fields.includes(selectedField);
    const matchesSearch = searchQuery === '' || 
      cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesField && matchesSearch;
  });

  const filteredCourses = freeCourses.filter(course => {
    const matchesField = selectedField === 'all' || course.fields.includes(selectedField);
    const matchesSearch = searchQuery === '' ||
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesField && matchesSearch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading recommendations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Skill Development</h2>
        <p className="text-gray-600 mt-1">
          {userField && userField !== 'all' 
            ? `Personalized recommendations for ${userField}`
            : 'Certifications, courses, and learning paths to advance your career'}
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Search</label>
              <Input
                placeholder="Search certifications, courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Career Field</label>
              <Select value={selectedField} onValueChange={setSelectedField}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  
                  {/* Business */}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50">Business</div>
                  <SelectItem value="Accounting">Accounting</SelectItem>
                  <SelectItem value="Business Analysis">Business Analysis</SelectItem>
                  <SelectItem value="Business Development">Business Development</SelectItem>
                  <SelectItem value="Consulting">Consulting</SelectItem>
                  <SelectItem value="Entrepreneurship">Entrepreneurship</SelectItem>
                  <SelectItem value="Finance">Finance</SelectItem>
                  <SelectItem value="Financial Analysis">Financial Analysis</SelectItem>
                  <SelectItem value="Human Resources">Human Resources</SelectItem>
                  <SelectItem value="Investment Banking">Investment Banking</SelectItem>
                  <SelectItem value="Management Consulting">Management Consulting</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Operations Management">Operations Management</SelectItem>
                  <SelectItem value="Project Management">Project Management</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  
                  {/* IT & Technology */}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50 mt-1">IT & Technology</div>
                  <SelectItem value="Artificial Intelligence">Artificial Intelligence</SelectItem>
                  <SelectItem value="Cloud Computing">Cloud Computing</SelectItem>
                  <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                  <SelectItem value="Data Analysis">Data Analysis</SelectItem>
                  <SelectItem value="Data Engineering">Data Engineering</SelectItem>
                  <SelectItem value="Data Science">Data Science</SelectItem>
                  <SelectItem value="DevOps">DevOps</SelectItem>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Machine Learning">Machine Learning</SelectItem>
                  <SelectItem value="Networking">Networking</SelectItem>
                  <SelectItem value="Software Engineering">Software Engineering</SelectItem>
                  
                  {/* Engineering */}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50 mt-1">Engineering</div>
                  <SelectItem value="Chemical Engineering">Chemical Engineering</SelectItem>
                  <SelectItem value="Civil Engineering">Civil Engineering</SelectItem>
                  <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                  <SelectItem value="Industrial Engineering">Industrial Engineering</SelectItem>
                  <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                  
                  {/* Healthcare & Nursing */}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50 mt-1">Healthcare & Nursing</div>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Healthcare Administration">Healthcare Administration</SelectItem>
                  <SelectItem value="Medical">Medical</SelectItem>
                  <SelectItem value="Nursing">Nursing</SelectItem>
                  
                  {/* Arts & Design */}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50 mt-1">Arts & Design</div>
                  <SelectItem value="Animation">Animation</SelectItem>
                  <SelectItem value="Graphic Design">Graphic Design</SelectItem>
                  <SelectItem value="Illustration">Illustration</SelectItem>
                  <SelectItem value="Interior Design">Interior Design</SelectItem>
                  <SelectItem value="UX Design">UX Design</SelectItem>
                  <SelectItem value="Web Design">Web Design</SelectItem>
                  
                  {/* Law */}
                  <div className="px-2 py-1.5 text-xs font-semibold text-gray-500 bg-gray-50 mt-1">Law</div>
                  <SelectItem value="Legal">Legal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="certifications" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="certifications">
            <Award className="w-4 h-4 mr-2" />
            Certifications ({filteredCertifications.length})
          </TabsTrigger>
          <TabsTrigger value="courses">
            <GraduationCap className="w-4 h-4 mr-2" />
            Free Courses ({filteredCourses.length})
          </TabsTrigger>
        </TabsList>

        {/* Certifications Tab */}
        <TabsContent value="certifications" className="space-y-4">
          {filteredCertifications.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No certifications found matching your criteria.</p>
              </CardContent>
            </Card>
          ) : (
            filteredCertifications.map((cert) => (
              <Card key={cert.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Award className="w-5 h-5 text-blue-600" />
                        <CardTitle className="text-xl">{cert.name}</CardTitle>
                      </div>
                      <p className="text-blue-600 font-medium">{cert.provider}</p>
                    </div>
                    <Badge variant="outline" className={
                      cert.level === 'Beginner' ? 'bg-green-50 text-green-700 border-green-300' :
                      cert.level === 'Intermediate' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                      'bg-purple-50 text-purple-700 border-purple-300'
                    }>
                      {cert.level}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">{cert.description}</p>
                  
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{cert.estimatedTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{cert.cost}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-gray-600">Industry Recognized</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cert.fields.map((field, idx) => (
                      <Badge key={idx} variant="secondary">
                        {field}
                      </Badge>
                    ))}
                  </div>

                  <Button 
                    onClick={() => window.open(cert.url, '_blank')}
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Learn More & Register
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Free Courses Tab */}
        <TabsContent value="courses" className="space-y-4">
          {filteredCourses.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <GraduationCap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No courses found matching your criteria.</p>
              </CardContent>
            </Card>
          ) : (
            filteredCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <BookOpen className="w-5 h-5 text-green-600" />
                        <CardTitle className="text-xl">{course.title}</CardTitle>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <p className="text-green-600 font-medium">{course.university}</p>
                        <span className="text-gray-400">•</span>
                        <p className="text-gray-600">{course.platform}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-300">
                      100% FREE
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{course.level}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Skills you'll learn:</p>
                    <div className="flex flex-wrap gap-2">
                      {course.skills.map((skill, idx) => (
                        <Badge key={idx} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {course.fields.map((field, idx) => (
                      <Badge key={idx} variant="secondary">
                        {field}
                      </Badge>
                    ))}
                  </div>

                  <Button 
                    onClick={() => window.open(course.url, '_blank')}
                    className="w-full"
                    variant="outline"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Start Learning Free
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}