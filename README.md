# AJS Overseas Education Consultancy

A modern, responsive website for AJS Overseas Education Consultancy - Your trusted partner in international education.

![Next.js](https://img.shields.io/badge/Next.js-16.0.5-black)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## 🌟 Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **SEO Optimized**: Complete metadata for all pages
- **Fast Performance**: Built with Next.js 16 and optimized for speed
- **Smooth Animations**: Framer Motion animations for enhanced UX
- **Contact Form**: Client-side validation with user feedback
- **Multi-Page**: Home, About, Services, Countries, and Contact pages

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📋 Prerequisites

- Node.js 20.x or higher
- npm or yarn package manager
- Git

## 🚀 Getting Started

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ajs-website.git
   cd ajs-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Framer Motion** (for animations):
   ```bash
   npm install framer-motion
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
ajs-website/
├── app/                      # Next.js App Router
│   ├── components/          # Reusable components
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── Hero.tsx         # Hero section
│   │   └── Footer.tsx       # Footer component
│   ├── about/               # About page
│   ├── services/            # Services page
│   ├── contact/             # Contact page
│   ├── countries/           # Countries page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── globals.css          # Global styles
├── public/                  # Static assets
│   ├── hero-bg.png         # Hero background
│   └── *-flag.png          # Country flags
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
├── vercel.json             # Vercel deployment config
└── package.json            # Dependencies
```

## 🎨 Pages

- **Home** (`/`): Hero section with CTA buttons
- **About** (`/about`): Company vision, mission, and statistics
- **Services** (`/services`): Six service offerings with detailed descriptions
- **Countries** (`/countries`): Study destinations (USA, UK, Canada, Australia)
- **Contact** (`/contact`): Contact form and company information

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

For detailed instructions, see the deployment guide in the artifacts directory.

## 📧 Contact

**AJS Overseas Education Consultancy**

- **Email**: info@ajsoverseas.com
- **Phone**: +91 123 456 7890
- **Address**: 123 Education Street, Suite 456, New Delhi, India - 110001

---

**Built with ❤️ for students pursuing their dreams of studying abroad**
