# Portfolio Website

A modern portfolio website built with Next.js 14 and TypeScript. Showcase your experience, projects, skills, publications, and contact info with a clean, recruiter-friendly design.

## 🚀 Features

- **Modern Design**: Clean layout with smooth animations (Framer Motion) and professional section headings
- **Sections**: About, Experience & Education, Publications, Projects, Skills, Contact
- **Category Pills**: Quick navigation to scroll to each section
- **Resume**: Upload (dev) and download resume PDF
- **Social Links**: LinkedIn, GitHub, LeetCode, share
- **SEO**: Metadata and Open Graph tags
- **Deployment**: Ready for Vercel

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Add your assets** (optional):
   - Place your avatar image at `/public/avatar.png` (recommended: 400x400px PNG)
   - Place your resume PDF at `/public/resume.pdf`
   - If the avatar image is missing, the site will show a gradient circle with your initial

4. **Customize your data**:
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
│       └── upload-resume/      # Resume PDF upload
├── components/
│   ├── Header.tsx              # Status badge + social icons
│   ├── Hero.tsx                # Avatar + name + tagline
│   ├── CategoryPills.tsx       # Navigation pills
│   ├── AboutSection.tsx        # About me content
│   ├── ExperienceSection.tsx   # Work experience timeline
│   ├── ProjectsSection.tsx     # Project cards grid
│   ├── SkillsSection.tsx       # Skill pills grouped by category
│   ├── ContactSection.tsx      # Contact information
│   └── Footer.tsx              # Footer
├── lib/
│   ├── portfolio-data.ts       # All portfolio data (single source of truth)
│   └── ...
├── public/
│   ├── avatar.png              # Avatar/memoji image
│   └── resume.pdf              # Downloadable resume
└── ...config files
```

## 🔑 Environment Variables

- Optional: `OPENAI_API_KEY` or Gemini keys if you add AI features later

## 🎨 Design Features

- Clean white background with subtle gradient blobs
- Centered avatar with soft green gradient glow
- Blue-to-purple gradient buttons for CTAs
- Smooth scroll animations
- Responsive design (mobile-first)
- Sticky header with backdrop blur on scroll

## 📄 License

This project is open source and available for personal use.

## 🙏 Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

---

**Note**: Make sure to replace placeholder data in `lib/portfolio-data.ts` with your actual information before deploying!
