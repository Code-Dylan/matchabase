# 🍵 Matchabase

> The Matcha Encyclopedia - A community-driven database for matcha products, reviews, and flavor profiles.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project set up
- Git installed

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then edit `.env.local` and add your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (keep secret!)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
matchabase/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── lib/                   # Utilities and configurations
│   ├── supabase/         # Supabase client setup
│   ├── utils/            # Helper functions
│   └── constants/        # App constants
├── public/               # Static assets
├── .env.local           # Environment variables (not in git)
└── package.json         # Dependencies
```

## 🗄️ Database

Your Supabase database is already configured with:
- ✅ 5 tables (matchas, reviews, user_profiles, helpful_votes, cultivar_info)
- ✅ Row Level Security (RLS) policies
- ✅ Triggers for auto-updating stats
- ✅ Full-text search capability
- ✅ Image storage bucket

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Deployment:** Vercel (recommended)

## 📝 Development Workflow

1. Make changes to components/pages
2. Test locally at `localhost:3000`
3. Commit to Git
4. Push to GitHub
5. Vercel auto-deploys from main branch

## 🔑 Environment Variables

Required variables in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_AMAZON_AFFILIATE_TAG=matchabase-20
NEXT_PUBLIC_ADS_ENABLED=false
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🚢 Deployment

### Deploy to Vercel:

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Post-Deployment:

1. Update `NEXT_PUBLIC_SITE_URL` to your production URL
2. Configure custom domain if desired
3. Enable Supabase email auth confirmation URLs

## 📚 Next Steps

Phase 2 will include:
- Complete homepage with search
- Browse/filter matchas page
- Single matcha detail page
- Review system
- User authentication
- Profile pages
- And more!

## 🤝 Contributing

This is a personal project, but contributions are welcome!

## 📄 License

MIT License - feel free to use this for your own projects.

---

Built with 🍵 by Code-Dylan
