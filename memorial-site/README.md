# 🌸 For Her — Private Memory Site

A beautiful password-protected site to share photos and messages.

## Deploy to Vercel (5 minutes)

### Step 1 — Upload to GitHub
1. Create a new repo on github.com (can be private)
2. Upload all these files to it

### Step 2 — Deploy on Vercel
1. Go to vercel.com → New Project
2. Import your GitHub repo
3. Click **Deploy**

### Step 3 — Set Passwords
In Vercel Dashboard → Your Project → Settings → Environment Variables, add:

| Variable | Value | Description |
|---|---|---|
| `SITE_PASSWORD` | anything you want | She uses this to enter the site |
| `ADMIN_PASSWORD` | something secret | You use this to manage content |

Then go to **Deployments** → **Redeploy** to apply the variables.

### Step 4 — Add Content
1. Go to `yoursite.vercel.app/admin`
2. Enter your **admin password**
3. Add photos (paste image URLs from imgur.com or imgbb.com)
4. Write messages from the heart 💕

### Step 5 — Share
Send her the site URL + her password. That's it! 🌸

---

## Local Development
```bash
cp .env.example .env.local
npm install
npm run dev
```
