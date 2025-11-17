# NyaAI - AI-Powered Legal Assistance Platform

<div align="center">

![NyaAI Logo](https://img.shields.io/badge/NyaAI-Legal%20Tech-purple?style=for-the-badge)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)

*Empowering Justice Through AI*

[Features](#features) • [Demo](#demo) • [Installation](#installation) • [Usage](#usage) • [Tech Stack](#tech-stack) • [Contributing](#contributing)

</div>

---

## 📖 Overview

**NyaAI** is a comprehensive legal assistance platform that leverages artificial intelligence to bridge the gap between citizens and legal professionals. The platform provides AI-powered legal advice, connects users with qualified lawyers, and offers tools for document summarization and government scheme discovery.

### 🎯 Mission

To democratize access to legal services and make legal assistance affordable, accessible, and efficient for everyone through cutting-edge AI technology.

---

## ✨ Features

### 🤖 **AI Legal Advisor**
- Real-time conversational AI chatbot trained on legal knowledge
- Contextual understanding of legal queries
- Instant legal guidance and preliminary advice
- Conversation history and session management
- Powered by Groq AI for fast, accurate responses

### ⚖️ **Lawyer Marketplace**
- **For Users:**
  - Search and filter lawyers by specialization, location, and experience
  - View lawyer profiles with ratings, qualifications, and experience
  - Request consultations with detailed case descriptions
  - Real-time request status tracking
  - Secure messaging with lawyers

- **For Lawyers:**
  - Professional dashboard with analytics
  - Case management system
  - Accept/reject consultation requests
  - Client messaging interface
  - Profile management with avatar upload
  - Availability status control
  - Performance metrics and statistics

### 📄 **Document Summarizer**
- AI-powered legal document analysis
- Extract key points and summaries
- Support for multiple document formats
- Quick understanding of complex legal documents

### 🏛️ **Government Schemes**
- Comprehensive database of government legal aid schemes
- Search and filter by eligibility criteria
- Detailed scheme information and application processes
- Stay updated with latest legal welfare programs

### 🔐 **Authentication & Security**
- Secure user authentication with Supabase
- Role-based access control (User/Lawyer)
- Session management with corruption recovery
- Password encryption and secure storage
- "Clear Cache & Retry" feature for session issues

### 🎨 **User Experience**
- Dark/Light theme toggle
- Responsive design for all devices
- Smooth animations and transitions
- Intuitive navigation
- Real-time updates and notifications
- Error boundaries for graceful error handling

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **bun**
- **Git**
- **Supabase Account** (for backend services)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GaurangDosar/NyaAI.git
   cd NyaAI
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase**
   
   a. Create a new Supabase project at [supabase.com](https://supabase.com)
   
   b. Run the database migrations:
   - Go to SQL Editor in Supabase Dashboard
   - Execute all migration files in order from `supabase/migrations/`
   
   c. Set up Edge Functions:
   ```bash
   supabase functions deploy ai-lawyer-chat
   supabase functions deploy lawyer-finder
   supabase functions deploy accept-case
   supabase functions deploy send-message
   supabase functions deploy document-summarizer
   ```
   
   d. Configure environment secrets for Edge Functions:
   ```bash
   supabase secrets set GROQ_API_KEY=your_groq_api_key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:8080`

---

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - UI component library
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **Recharts** - Data visualization

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Real-time subscriptions
  - Storage for avatars
  - Edge Functions (Deno runtime)

### AI/ML
- **Groq AI** - Fast AI inference
- **LLaMA Models** - Language understanding

### DevOps
- **Git** - Version control
- **GitHub** - Repository hosting
- **Supabase CLI** - Backend management

---

## 📁 Project Structure

```
NyaAI/
├── public/                    # Static assets
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # shadcn/ui components
│   │   ├── ErrorBoundary.tsx
│   │   ├── Navigation.tsx
│   │   ├── LocationAutocomplete.tsx
│   │   └── ...
│   ├── contexts/            # React contexts
│   │   └── AuthContext.tsx  # Authentication state management
│   ├── hooks/               # Custom React hooks
│   ├── integrations/        # External service integrations
│   │   └── supabase/       # Supabase client and types
│   ├── lib/                 # Utility libraries
│   │   ├── auth-utils.ts   # Authentication utilities
│   │   ├── storage-utils.ts # Storage management
│   │   └── utils.ts        # General utilities
│   ├── pages/              # Page components
│   │   ├── Index.tsx       # Landing page
│   │   ├── Auth.tsx        # Login/Signup
│   │   ├── Dashboard.tsx   # User dashboard
│   │   ├── LawyerDashboard.tsx  # Lawyer dashboard
│   │   ├── FindLawyers.tsx # Lawyer marketplace
│   │   ├── AIChatbot.tsx   # AI chat interface
│   │   ├── DocumentSummarizer.tsx
│   │   ├── GovernmentSchemes.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx             # Root component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── supabase/
│   ├── functions/          # Edge Functions
│   │   ├── ai-lawyer-chat/
│   │   ├── lawyer-finder/
│   │   ├── accept-case/
│   │   ├── send-message/
│   │   └── document-summarizer/
│   └── migrations/         # Database migrations
├── .env                    # Environment variables
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

---

## 🗄️ Database Schema

### Tables

**profiles**
- User profile information
- Avatar, name, email, phone, location
- Bio and availability status

**user_roles**
- Role assignment (user/lawyer)
- Links users to their roles

**lawyer_profiles**
- Lawyer-specific information
- Specialization, license number, experience
- Court level, bar association, practice areas

**cases**
- Case management
- Client-lawyer assignments
- Case status and details

**lawyer_messages**
- Messaging between users and lawyers
- Real-time communication

**chat_sessions** & **chat_messages**
- AI chatbot conversations
- Session and message history

**government_schemes**
- Government legal aid schemes database

**documents**
- Document storage and metadata

---

## 🔑 Key Features Implementation

### Authentication Flow
1. User signs up with email/password and role (user/lawyer)
2. Profile created automatically with trigger
3. Role assigned in user_roles table
4. Session management with corruption detection
5. Automatic cleanup of corrupted sessions

### Lawyer Discovery
1. Users search for lawyers by filters
2. Lawyer profiles fetched from database
3. Request consultation with case details
4. Request stored in cases table
5. Lawyer receives notification

### AI Chat
1. User sends message to AI
2. Message stored in chat_messages
3. Context sent to Groq AI via Edge Function
4. AI response streamed back
5. Conversation history maintained

### Case Management
1. Lawyer views pending requests
2. Accept/reject with one click
3. Status updated in database
4. User notified of decision
5. Case moves to active cases

---

## 🎨 Customization

### Theme Configuration

Edit `tailwind.config.ts` to customize colors:

```typescript
theme: {
  extend: {
    colors: {
      primary: "hsl(280, 100%, 60%)",
      secondary: "hsl(290, 80%, 70%)",
      // ... customize more colors
    }
  }
}
```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `GROQ_API_KEY` | Groq AI API key (Edge Function) | Yes |

---

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for type errors
npm run type-check

# Lint code
npm run lint
```

---

## 📝 Common Issues & Solutions

### Issue: Infinite Loop on Refresh
**Solution:** The infinite loop fix is already implemented in `AuthContext.tsx` with initialization mutex and event deduplication.

### Issue: Session Corruption
**Solution:** Use the "Clear Cache & Retry" button on the login page, or call `clearSupabaseStorage()` utility.

### Issue: Avatar Upload Fails
**Solution:** Ensure you've run the avatars bucket migration in Supabase:
```sql
-- Run this in Supabase SQL Editor
-- File: supabase/migrations/20251108140000_create_avatars_bucket.sql
```

### Issue: Edge Functions Not Working
**Solution:** 
1. Deploy functions: `supabase functions deploy <function-name>`
2. Set secrets: `supabase secrets set GROQ_API_KEY=your_key`
3. Check function logs in Supabase Dashboard

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Add comments for complex logic
- Keep components small and focused

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Gaurang Dosar** - *Initial work* - [@GaurangDosar](https://github.com/GaurangDosar)

---

## 🙏 Acknowledgments

- **Groq** for providing fast AI inference
- **Supabase** for excellent backend services
- **shadcn/ui** for beautiful UI components
- **Spline** for 3D graphics
- **Lucide** for icon library
- All contributors and users of NyaAI

---

## 📞 Support

For support, email [support@nyaai.com](mailto:support@nyaai.com) or open an issue on GitHub.

---

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] Video consultation feature
- [ ] Payment integration
- [ ] Multi-language support
- [ ] Advanced AI legal document generation
- [ ] Case law search and citation
- [ ] Lawyer verification system
- [ ] Client review and rating system
- [ ] Calendar and appointment scheduling
- [ ] Email notifications
- [ ] SMS alerts

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/GaurangDosar/NyaAI?style=social)
![GitHub forks](https://img.shields.io/github/forks/GaurangDosar/NyaAI?style=social)
![GitHub issues](https://img.shields.io/github/issues/GaurangDosar/NyaAI)
![GitHub pull requests](https://img.shields.io/github/issues-pr/GaurangDosar/NyaAI)

---

<div align="center">

**Made with ❤️ for a better legal system**

[⬆ Back to Top](#nyaai---ai-powered-legal-assistance-platform)

</div>
