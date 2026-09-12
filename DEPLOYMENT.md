# 🚀 Deployment Guide

Once you're happy with how your portfolio looks on your local machine (`http://localhost:3000`), it's time to share it with the world! 

This project is built with Next.js, making it incredibly easy to deploy using Vercel (the creators of Next.js).

## Option 1: Deploy with Vercel (Easiest & Recommended)

Vercel provides seamless deployment for Next.js applications with out-of-the-box support for App Router and edge functions.

### Step 1: Push your code to GitHub
1. Create a new repository on [GitHub](https://github.com/new).
2. Push your local `huzefa-portfolio` repository to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: Cyberpunk Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 2: Import to Vercel
1. Go to [Vercel](https://vercel.com/) and sign up/log in with your GitHub account.
2. Click **"Add New..."** > **"Project"**.
3. Import the GitHub repository you just created.
4. Leave all build settings as their defaults (Vercel automatically detects Next.js).
5. Click **Deploy**.

Within 2 minutes, your site will be live!

---

## Option 2: Deploy with Netlify

1. Push your code to GitHub (see Step 1 above).
2. Go to [Netlify](https://www.netlify.com/) and log in.
3. Click **"Add new site"** > **"Import an existing project"**.
4. Choose GitHub and select your repository.
5. Build settings:
   - Base directory: `(leave blank)`
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click **Deploy site**.

## Custom Domains

Once deployed on either Vercel or Netlify, you can configure a custom domain (e.g., `huzefabagwan.com`) in the platform's settings dashboard under "Domains". You will just need to add a few DNS records provided by the platform to your domain registrar.
