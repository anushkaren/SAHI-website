# SAHI Website - Quick Deployment Guide

## 🚀 Fastest Deployment Options

### Option 1: Vercel (RECOMMENDED - Easiest)

**Why Vercel?**
- Automatic HTTPS
- Global CDN
- Zero configuration
- Automatic builds on Git push
- FREE for personal/student projects

**Steps:**
1. Create account at [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from Git (GitHub/GitLab/Bitbucket)
4. Vercel auto-detects Vite - no configuration needed
5. Click "Deploy"
6. Done! Your site is live in ~60 seconds

**Custom Domain (Optional):**
- Go to Project Settings > Domains
- Add your domain (e.g., sahi.org)
- Follow DNS instructions

---

### Option 2: Netlify

**Steps:**
1. Build the project locally:
   ```bash
   npm run build
   ```

2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist/` folder to the upload area
4. Your site is live!

**For continuous deployment:**
- Connect your Git repository
- Netlify will auto-deploy on every push

---

### Option 3: GitHub Pages

**Best for:** Simple hosting directly from GitHub

**Steps:**
1. Update `vite.config.js`:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/sahi-website/' // Your repo name
   })
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages in repo settings
6. Site will be at: `https://yourusername.github.io/sahi-website`

---

## 📝 Pre-Deployment Checklist

- [ ] Test the site locally (`npm run dev`)
- [ ] Build successfully (`npm run build`)
- [ ] Check all links work
- [ ] Verify mobile responsiveness
- [ ] Update contact email addresses
- [ ] Add Google Analytics (optional)
- [ ] Set up email service for Subscribe form

---

## 🔧 Post-Deployment Tasks

### 1. Email Integration (Mailchimp)
The Subscribe page needs Mailchimp integration:
- Create free Mailchimp account
- Get audience ID and API key
- Update `src/pages/Subscribe.jsx` with your credentials

### 2. Custom Domain Setup
If you have a domain (e.g., sahi.org):
- Add domain in hosting platform settings
- Update DNS records at your domain registrar
- Wait for DNS propagation (can take 24-48 hours)

### 3. Analytics (Optional)
Add Google Analytics:
1. Create GA4 property
2. Add tracking code to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   ```

### 4. SEO Optimization
- Submit sitemap to Google Search Console
- Add meta tags for social sharing
- Verify all page titles and descriptions

---

## 🆘 Troubleshooting

**Build fails:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Try `npm run build` again

**Routing doesn't work on deployed site:**
- Add a `_redirects` file in `public/` folder with:
  ```
  /* /index.html 200
  ```

**Styles not loading:**
- Check that `base` in `vite.config.js` matches your deployment path
- Clear browser cache

---

## 📊 Recommended Deployment: Vercel

For SAHI, we recommend **Vercel** because:
- ✅ Free for students/non-profits
- ✅ Automatic HTTPS
- ✅ Fast global CDN
- ✅ Easy custom domains
- ✅ Preview deployments for every Git push
- ✅ Zero configuration

**Time to deploy: ~2 minutes**

---

## 💡 Need Help?

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages: https://pages.github.com

---

## 🎉 Congratulations!

Once deployed, your SAHI website will be live and accessible to communities worldwide. Share the link on social media, with partner organizations, and at community events!

**Next Steps:**
1. Share with the team
2. Gather feedback
3. Plan content updates
4. Reach out to potential partners
5. Launch social media presence
