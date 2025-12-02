# Deployment Guide

## Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
# Get these values from your Supabase project settings: https://app.supabase.com/project/_/settings/api

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: Service Role Key (only use server-side, never expose to client)
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Environment
NODE_ENV=development
```

### Getting Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project (or create a new one)
3. Navigate to **Settings** → **API**
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   - Copy `.env.example` to `.env.local` (if it exists)
   - Or create `.env.local` manually with the variables above

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## Deploy to Vercel

### Option 1: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Add environment variables**
   ```bash
   vercel env add NEXT_PUBLIC_SUPABASE_URL
   vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```

5. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Option 2: Vercel Dashboard

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click **"New Project"**
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure environment variables**
   - In project settings, go to **Environment Variables**
   - Add:
     - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   - Select **Production**, **Preview**, and **Development** environments

4. **Deploy**
   - Click **"Deploy"**
   - Vercel will build and deploy automatically
   - Future pushes to main branch will auto-deploy

## Deploy to Other Platforms

### Netlify

1. **Build settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

2. **Environment variables**
   - Add in Netlify dashboard → Site settings → Environment variables

### Railway

1. **Connect GitHub repository**
2. **Add environment variables** in Railway dashboard
3. **Deploy** - Railway auto-detects Next.js

### AWS Amplify

1. **Connect repository**
2. **Build settings** (auto-detected):
   - Build command: `npm run build`
   - Output directory: `.next`
3. **Environment variables** in Amplify console

## Database Setup

### Supabase Tables Required

Create these tables in your Supabase SQL Editor:

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  school TEXT,
  impact_score INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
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
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quest Participants (many-to-many)
CREATE TABLE quest_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quest_id UUID REFERENCES quests(id),
  user_id UUID REFERENCES users(id),
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(quest_id, user_id)
);

-- Schools table
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  country TEXT,
  lat FLOAT,
  lng FLOAT,
  active_quests INTEGER DEFAULT 0
);

-- Market Requests
CREATE TABLE market_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill TEXT NOT NULL,
  school_id UUID REFERENCES schools(id),
  credits INTEGER NOT NULL,
  urgency TEXT DEFAULT 'medium',
  description TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Skills
CREATE TABLE user_skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  skill TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  verified_at TIMESTAMP WITH TIME ZONE
);

-- Completed Quests
CREATE TABLE completed_quests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  quest_id UUID REFERENCES quests(id),
  impact_earned INTEGER,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Enable Real-time

1. Go to **Database** → **Replication** in Supabase Dashboard
2. Enable replication for:
   - `quest_participants`
   - Any other tables you want real-time updates

### Row Level Security (RLS)

Enable RLS and create policies:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quest_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE completed_quests ENABLE ROW LEVEL SECURITY;

-- Example policies (adjust based on your requirements)
CREATE POLICY "Users can view all quests"
ON quests FOR SELECT
USING (true);

CREATE POLICY "Users can view their own profile"
ON users FOR SELECT
USING (auth.uid() = id);
```

## Troubleshooting

### Build Errors

- **Missing dependencies**: Run `npm install`
- **Environment variables**: Ensure `.env.local` exists and has correct values
- **TypeScript errors**: Check `next.config.js` configuration

### Runtime Errors

- **Supabase connection**: Verify environment variables are set correctly
- **RLS policies**: Check that your RLS policies allow the operations you need
- **Real-time subscriptions**: Ensure replication is enabled for subscribed tables

### Deployment Issues

- **Vercel build fails**: Check build logs in Vercel dashboard
- **Environment variables not working**: Ensure they're set in platform settings, not just `.env.local`
- **CORS errors**: Check Supabase CORS settings in project settings

## Security Checklist

- [ ] Never commit `.env.local` to git (already in `.gitignore`)
- [ ] Use RLS policies to secure database access
- [ ] Only use `NEXT_PUBLIC_` prefix for client-side variables
- [ ] Keep service role key server-side only
- [ ] Enable HTTPS in production
- [ ] Review and update security headers in `next.config.js`

## Support

For deployment issues:
- Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- Check [Supabase Docs](https://supabase.com/docs)
- Check [Vercel Docs](https://vercel.com/docs)

