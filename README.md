# AI Portfolio Website

A modern, production-ready AI-powered portfolio website built with Next.js 14, TypeScript, and OpenAI. Features an interactive chatbot that answers questions about your professional background, experience, projects, and skills.

## 🚀 Features

- **AI-Powered Chatbot**: Ask questions about the portfolio owner, powered by OpenAI GPT-4o-mini
- **Modern Design**: Clean, responsive UI with smooth animations using Framer Motion
- **Interactive Sections**: About, Experience, Projects, Skills, and Contact sections
- **Category Pills**: Quick-access navigation that triggers predefined chatbot questions
- **Social Integration**: Links to LinkedIn, GitHub, LeetCode, and share functionality
- **Resume Download**: Direct download link for resume PDF
- **SEO Optimized**: Built-in metadata and Open Graph tags
- **Performance**: Optimized for Lighthouse scores 90+

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: OpenAI API (GPT-4o-mini) via Vercel AI SDK
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Then edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-api-key-here
   ```

4. **Add your assets**:
   - Place your avatar image at `/public/avatar.png` (recommended: 400x400px PNG)
   - Place your resume PDF at `/public/resume.pdf`
   - If the avatar image is missing, the site will show a gradient circle with your initial

5. **Customize your data**:
   - Edit `/lib/portfolio-data.ts` with your personal information, experience, projects, and skills

## 🏃 Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Customization

### Updating Portfolio Data

All portfolio data is centralized in `/lib/portfolio-data.ts`. Update this single file to change:

- Personal information (name, title, tagline, status)
- Social media links
- About section content
- Work experience
- Education
- Projects
- Skills
- Contact information

### Customizing the AI System Prompt

The AI chatbot's behavior and knowledge base can be customized in `/lib/system-prompt.ts`. This file automatically includes all data from `portfolio-data.ts`, so you typically don't need to modify it unless you want to change the AI's response style or add additional rules.

### Styling

- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component-specific styles are inline using Tailwind classes

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Add Environment Variable**:
   - In Vercel project settings, add `OPENAI_API_KEY` with your API key value

4. **Deploy**:
   - Vercel will automatically deploy on every push to main branch

### Manual Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
ai-portfolio/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main landing page
│   ├── globals.css             # Global styles + Tailwind
│   └── api/
│       └── chat/
│           └── route.ts        # AI chatbot API endpoint
├── components/
│   ├── Header.tsx              # Status badge + social icons
│   ├── Hero.tsx                # Avatar + name + tagline
│   ├── ChatInput.tsx           # Chat input component
│   ├── ChatWindow.tsx          # Chat conversation UI
│   ├── CategoryPills.tsx       # Navigation pills
│   ├── AboutSection.tsx        # About me content
│   ├── ExperienceSection.tsx   # Work experience timeline
│   ├── ProjectsSection.tsx     # Project cards grid
│   ├── SkillsSection.tsx       # Skill pills grouped by category
│   ├── ContactSection.tsx      # Contact information
│   └── Footer.tsx              # Footer
├── lib/
│   ├── portfolio-data.ts       # All portfolio data (single source of truth)
│   └── system-prompt.ts        # AI chatbot system prompt
├── public/
│   ├── avatar.png              # Avatar/memoji image
│   └── resume.pdf              # Downloadable resume
└── ...config files
```

## 🔑 Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (required for chatbot functionality)

## 🎨 Design Features

- Clean white background with subtle gradient blobs
- Centered avatar with soft green gradient glow
- Blue-to-purple gradient buttons for CTAs
- Smooth scroll animations
- Responsive design (mobile-first)
- Sticky header with backdrop blur on scroll

## 🤖 AI Chatbot

The chatbot uses OpenAI's GPT-4o-mini model and is configured to:

- Answer questions in first person as if it's the portfolio owner
- Have knowledge of all portfolio data (experience, projects, skills, etc.)
- Provide concise but informative responses
- Be enthusiastic about internship opportunities
- Handle technical discussions knowledgeably

The system prompt automatically includes all data from `portfolio-data.ts`, so updating your portfolio data will automatically update the chatbot's knowledge.

## 📄 License

This project is open source and available for personal use.

## 🙏 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Vercel AI SDK](https://sdk.vercel.ai/)
- [OpenAI](https://openai.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

**Note**: Make sure to replace placeholder data in `lib/portfolio-data.ts` with your actual information before deploying!
