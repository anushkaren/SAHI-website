# SAHI - South Asian Health Initiative Website

A modern, responsive website providing culturally informed healthcare education for South Asian women and communities.

## Features

- 🎨 Modern, accessible design with warm health-themed colors
- 📱 Fully responsive mobile-first layout
- 🚀 Fast performance with React + Vite
- 💅 Beautiful UI with Tailwind CSS
- 🔍 SEO-optimized pages
- ♿ Accessibility-focused design

## Project Structure

```
sahi-website/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx    # Main navigation with mobile menu
│   │   └── Footer.jsx         # Footer with links and disclaimer
│   ├── pages/
│   │   ├── Home.jsx           # Homepage with hero and featured topics
│   │   ├── Diet.jsx           # Nutrition and diet guidance
│   │   ├── Exercise.jsx       # Movement and fitness resources
│   │   ├── Screenings.jsx     # Preventative health screenings
│   │   ├── MentalHealth.jsx   # Mental wellness resources
│   │   ├── WomensHealth.jsx   # Women's & reproductive health
│   │   ├── Outreach.jsx       # Community outreach & partnerships
│   │   └── Subscribe.jsx      # Newsletter subscription
│   ├── App.jsx                # Main app component with routing
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles and Tailwind config
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Steps

1. **Navigate to the project directory:**
   ```bash
   cd sahi-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`

4. **Build for production:**
   ```bash
   npm run build
   ```
   This creates optimized files in the `dist/` directory.

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## Deployment Options

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```
   Follow the prompts to connect your project.

**Or deploy via Vercel Dashboard:**
- Go to [vercel.com](https://vercel.com)
- Import your Git repository
- Vercel will auto-detect Vite settings
- Click "Deploy"

### Option 2: Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy via Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

**Or via Netlify Dashboard:**
- Drag and drop the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.js` with your repo name:
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  'sahi-teal': { /* your colors */ },
  'sahi-coral': { /* your colors */ },
  'sahi-cream': { /* your colors */ },
}
```

### Content
- Each page is in `src/pages/`
- Edit the JSX files to update content
- Add trusted sources, statistics, or resource links

### Email Integration
The Subscribe page uses a placeholder form. To integrate with Mailchimp:
1. Create a Mailchimp account
2. Get your API key and list ID
3. Update the form submission handler in `src/pages/Subscribe.jsx`

## Features by Page

### Home
- Hero section with mission statement
- Statistics on health disparities
- Featured topic cards
- Research visualization placeholder
- Call-to-action sections

### Topic Pages (Diet, Exercise, etc.)
- Hero sections with icons
- Key takeaways
- Evidence-based guidance
- Research placeholders
- Trusted resource links

### Outreach
- Community initiatives
- Partnership information
- Upcoming events
- Downloadable resources

### Subscribe
- Newsletter signup form
- Interest selection
- Privacy information

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing

## Contributing
This is a student-led initiative. For contributions or partnership inquiries, contact partnerships@sahi.org

## License
© 2024 South Asian Health Initiative. All rights reserved.

## Disclaimer
This site is for educational purposes only and not medical advice. Always consult with a qualified healthcare professional for medical concerns.
