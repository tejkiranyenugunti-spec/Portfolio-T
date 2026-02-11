# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the root directory:
```
OPENAI_API_KEY=sk-your-api-key-here
```

Get your API key from: https://platform.openai.com/api-keys

### 3. Add Your Assets
- Add your avatar image to `/public/avatar.png` (recommended: 400x400px)
- Add your resume PDF to `/public/resume.pdf`

### 4. Customize Your Data
Edit `/lib/portfolio-data.ts` with your:
- Personal information
- Social media links
- Experience and education
- Projects
- Skills
- Contact information

### 5. Run Development Server
```bash
npm run dev
```

Visit http://localhost:3000 to see your portfolio!

## 📝 Important Notes

- **Without OpenAI API Key**: The site will still work, but the chatbot will show an error. You can test the UI without the API key.
- **Avatar Image**: If you don't add an avatar, Next.js will show a broken image icon. Make sure to add your image!
- **Resume PDF**: The download button will work once you add your resume file.

## 🚢 Deploy to Vercel

1. Push your code to GitHub
2. Import to Vercel: https://vercel.com/new
3. Add environment variable: `OPENAI_API_KEY`
4. Deploy!

Your portfolio will be live in minutes! 🎉
