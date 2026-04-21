# Dilip Pal — Portfolio Website

A modern, premium, interactive portfolio website built with **Next.js 14**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## ✨ Features

- 🌙 Dark/Light mode with smooth transitions
- 🎬 Animated preloader with branded reveal
- ⌨️ Typing animation hero section
- 🎨 Glassmorphism UI elements throughout
- 📱 Fully responsive (mobile-first design)
- 🔍 SEO optimized with OpenGraph tags
- 🧭 Scroll-spy navigation with active highlights
- 🎯 Project filtering by category
- 📋 Project detail modals
- 🛡️ Security Labs section with terminal-style cards
- 📊 Animated skill progress bars
- 📅 Alternating timeline for experience/education
- 💬 Testimonials section
- 📈 GitHub stats section
- 📧 Contact form with mailto integration
- ⬆️ Floating back-to-top button
- ✨ Micro-animations and hover effects everywhere
- 🌫️ Noise texture overlay for premium feel

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter, Space Grotesk, JetBrains Mono (Google Fonts)

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles + design system
│   │   ├── layout.tsx           # Root layout with fonts + SEO
│   │   └── page.tsx             # Main page composing all sections
│   ├── components/
│   │   ├── ThemeProvider.tsx     # Dark/Light mode context
│   │   ├── Preloader.tsx        # Animated loading screen
│   │   ├── Navbar.tsx           # Sticky nav with scroll spy
│   │   ├── Hero.tsx             # Hero with typing effect
│   │   ├── About.tsx            # Bio + stats + focus areas
│   │   ├── Skills.tsx           # Categorized skill cards
│   │   ├── Projects.tsx         # Filterable projects + modal
│   │   ├── SecurityLabs.tsx     # Pentest labs showcase
│   │   ├── Experience.tsx       # Timeline section
│   │   ├── Achievements.tsx     # Certifications + achievements
│   │   ├── CurrentlyLearning.tsx# Learning progress section
│   │   ├── GitHubStats.tsx      # GitHub profile stats
│   │   ├── Testimonials.tsx     # Testimonial cards
│   │   ├── Contact.tsx          # Contact form + social links
│   │   └── Footer.tsx           # Footer + back-to-top
│   └── data/
│       └── portfolio.ts         # All portfolio content/data
├── tailwind.config.ts           # Extended Tailwind config
├── postcss.config.mjs           # PostCSS config
├── tsconfig.json                # TypeScript config
├── next.config.mjs              # Next.js config
└── package.json                 # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/Legend-coding/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

The easiest way to deploy this portfolio:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"New Project"**
4. Import your portfolio repository
5. Click **"Deploy"** — Vercel auto-detects Next.js
6. Your site will be live at `your-project.vercel.app`

### Custom Domain (Optional)
1. In Vercel dashboard, go to **Settings > Domains**
2. Add your custom domain
3. Update DNS records as instructed by Vercel

## 📝 Customization

All portfolio content is centralized in `src/data/portfolio.ts`:

- **Personal info**: Name, email, social links
- **Skills**: Categories and individual skills
- **Projects**: All project details
- **Timeline**: Experience and education entries
- **Achievements**: Certifications and accomplishments
- **Security Labs**: Security research projects
- **Testimonials**: Testimonial content

Simply edit this file to update your portfolio content without touching any component code.

## 📄 Adding Your Resume

Place your resume PDF file at `public/resume.pdf` to enable the "Download Resume" button.

## 📜 License

MIT License — feel free to use this as a template for your own portfolio.

---

Made with ❤️ by **Dilip Pal**
