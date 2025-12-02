# Schoolar - Collaborative Education Platform

A modern, dark-mode collaborative education platform built with Next.js, Supabase, and Tailwind CSS. Connect students across schools, complete quests, trade skills, and build your impact score.

## 🚀 Features

- **🎯 Command Center**: Dashboard with active quests, impact tracking, and real-time collaboration
- **🌐 The Hive**: Interactive global school network visualization with real-time connections
- **🛒 Skill Market**: Trade skills and earn Impact Points through peer-to-peer learning
- **👤 Profile**: Comprehensive student profile with quest timeline, skill badges, and verification history
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **⚡ Real-time Updates**: Live data synchronization using Supabase real-time subscriptions
- **🎨 Beautiful UI**: Dark mode theme with glassmorphism effects and smooth animations
- **♿ Accessible**: WCAG compliant with keyboard navigation and screen reader support

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Database & Backend**: [Supabase](https://supabase.com/) (PostgreSQL + Real-time)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/) (recommended)

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.0 or higher installed ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- A **Supabase account** ([Sign up free](https://supabase.com/))
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd schoolar-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Open `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

#### Getting Your Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Sign in or create a new account
3. Create a new project (or select an existing one)
4. Navigate to **Settings** → **API**
5. Copy the following:
   - **Project URL** → Use for `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → Use for `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4. Set Up Supabase Database

Run the following SQL in your Supabase SQL Editor (Dashboard → SQL Editor):

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  school TEXT,
  impact_score INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Schools table
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  country TEXT,
  lat FLOAT,
  lng FLOAT,
  active_quests INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quests table
CREATE TABLE quests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  deadline DATE,
  progress INTEGER DEFAULT 0,
  impact_reward INTEGER DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quest Participants (many-to-many)
CREATE TABLE quest_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quest_id UUID REFERENCES quests(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(quest_id, user_id)
);

-- Market Requests
CREATE TABLE market_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill TEXT NOT NULL,
  school_id UUID REFERENCES schools(id),
  user_id UUID REFERENCES users(id),
  credits INTEGER NOT NULL,
  urgency TEXT DEFAULT 'medium' CHECK (urgency IN ('low', 'medium', 'high')),
  description TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Skills
CREATE TABLE user_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  skill TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  verified_by UUID REFERENCES users(id),
  verified_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Completed Quests
CREATE TABLE completed_quests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  quest_id UUID REFERENCES quests(id) ON DELETE CASCADE,
  impact_earned INTEGER,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quest_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE completed_quests ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies (adjust based on your requirements)
CREATE POLICY "Users can view all quests" ON quests FOR SELECT USING (true);
CREATE POLICY "Users can view all schools" ON schools FOR SELECT USING (true);
CREATE POLICY "Users can view all market requests" ON market_requests FOR SELECT USING (status = 'active');
CREATE POLICY "Users can view their own profile" ON users FOR SELECT USING (auth.uid() = id);
```

### 5. Enable Real-time Subscriptions

1. Go to **Database** → **Replication** in Supabase Dashboard
2. Enable replication for:
   - `quest_participants` table
   - Any other tables you want real-time updates for

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📝 Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes | `https://xxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous/public key | Yes | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |

> **Note**: Never commit `.env.local` to version control. It's already included in `.gitignore`.

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server (after build)
npm start

# Run linter
npm run lint
```

## 📁 Project Structure

```
schoolar-app/
├── app/                      # Next.js App Router
│   ├── page.js              # Command Center (home page)
│   ├── hive/                # The Hive page
│   ├── market/              # Skill Market page
│   ├── profile/             # Profile page
│   ├── layout.js            # Root layout with sidebar
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Sidebar.jsx          # Navigation sidebar
│   ├── QuestCard.jsx        # Quest display card
│   ├── NetworkMap.jsx       # School network visualization
│   ├── MarketRequestCard.jsx # Market request card
│   ├── ProfileHero.jsx      # Profile header
│   └── ...                  # Other components
├── lib/                     # Utilities and configurations
│   ├── api.js              # Supabase API functions
│   ├── supabase.js         # Supabase client setup
│   ├── stores/             # Zustand state stores
│   │   └── authStore.js    # Authentication store
│   └── mockData.js         # Mock data for development
├── .env.local              # Environment variables (gitignored)
├── .env.example            # Environment template
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── package.json            # Dependencies and scripts
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click **"New Project"**
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables**
   - In project settings → **Environment Variables**
   - Add:
     - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   - Select all environments (Production, Preview, Development)

4. **Deploy**
   - Click **"Deploy"**
   - Wait for build to complete
   - Your app will be live at `https://your-project.vercel.app`

### Deploy to Other Platforms

The app can be deployed to any platform supporting Next.js:

- **Netlify**: Connect GitHub repo, set build command `npm run build`, publish directory `.next`
- **Railway**: Connect repo, add environment variables, auto-deploys
- **AWS Amplify**: Connect repo, auto-detects Next.js, add env vars
- **DigitalOcean App Platform**: Connect repo, set buildpack to Node.js

## 🔒 Security Best Practices

- ✅ Never commit `.env.local` to version control
- ✅ Use Row Level Security (RLS) policies in Supabase
- ✅ Only expose `NEXT_PUBLIC_` variables to the client
- ✅ Keep service role keys server-side only
- ✅ Enable HTTPS in production
- ✅ Regularly update dependencies

## 🐛 Troubleshooting

### Build Errors

**Issue**: `Module not found` errors
- **Solution**: Run `npm install` to ensure all dependencies are installed

**Issue**: Environment variables not working
- **Solution**: Ensure `.env.local` exists and variables start with `NEXT_PUBLIC_` for client-side access

### Runtime Errors

**Issue**: Supabase connection errors
- **Solution**: Verify environment variables are set correctly in `.env.local` and deployment platform

**Issue**: Real-time subscriptions not working
- **Solution**: Enable replication for the table in Supabase Dashboard → Database → Replication

**Issue**: RLS policy errors
- **Solution**: Check your RLS policies in Supabase and ensure they allow the operations you need

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💬 Support

For questions and support:
- Open an issue on GitHub
- Check the [Supabase Community](https://github.com/supabase/supabase/discussions)
- Review the [Next.js Discussions](https://github.com/vercel/next.js/discussions)

---

Built with ❤️ using Next.js and Supabase
