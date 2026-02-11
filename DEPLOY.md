# 🚀 Deploy to Vercel - Step by Step Guide

## Option 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Push to GitHub
1. Go to https://github.com/new
2. Create a new repository (e.g., `ai-portfolio`)
3. **Don't initialize with README** (you already have files)
4. Copy the repository URL

### Step 2: Initialize Git and Push
```bash
cd /Users/tejkiranyenugunti/Downloads/Portfolio
git init
git add .
git commit -m "Initial commit: AI Portfolio website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 3: Deploy to Vercel
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Vercel will auto-detect Next.js
5. **IMPORTANT**: Add Environment Variable:
   - Name: `OPENAI_API_KEY`
   - Value: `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`
6. Click "Deploy"

### Step 4: Wait for Deployment
- Vercel will build and deploy automatically
- You'll get a URL like: `https://your-project.vercel.app`
- Your portfolio will be live! 🎉

---

## Option 2: Deploy via Vercel CLI

### Install Vercel CLI
```bash
npm i -g vercel
```

### Deploy
```bash
cd /Users/tejkiranyenugunti/Downloads/Portfolio
vercel
```

Follow the prompts:
- Login to Vercel
- Link to existing project or create new
- When asked about environment variables, add:
  - `OPENAI_API_KEY` = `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`

---

## ⚠️ Important Notes

1. **API Key Security**: Your API key is already exposed in this file. After deployment, consider regenerating it at https://platform.openai.com/api-keys

2. **Assets**: Make sure to add:
   - `/public/avatar.png` (your avatar image)
   - `/public/resume.pdf` (your resume)

3. **Customize Data**: Edit `/lib/portfolio-data.ts` with your actual information before deploying

4. **Environment Variables**: The `.env.local` file is gitignored, so you MUST add the API key in Vercel's dashboard under Project Settings → Environment Variables

---

## ✅ After Deployment

Your portfolio will be live at: `https://your-project-name.vercel.app`

The AI chatbot will work once the API key is configured in Vercel!
