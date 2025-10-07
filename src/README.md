# CareerPath - AI-Powered Career Development Platform

A comprehensive career development application that helps users build resumes, match jobs, and develop skills with AI assistance.

## Features

- **Resume Builder**: Multiple professional templates with real-time preview
- **Job Matching**: AI-powered job recommendations based on skills and preferences  
- **Skill Development**: Personalized learning paths and progress tracking
- **User Authentication**: Secure sign-up and login with Supabase
- **Data Persistence**: All user data saved securely in the cloud

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS v4
- **Backend**: Supabase (Auth, Database, Edge Functions)
- **UI Components**: ShadCN/UI
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify ready

## Getting Started

### Prerequisites
- Node.js 18+ 
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/careerpath-app.git
cd careerpath-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Fill in your Supabase credentials in `.env`

4. Start the development server:
```bash
npm run dev
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on each push

### Manual Build
```bash
npm run build
```

## Environment Variables

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details