# Sachin Bedke – Professional Developer Portfolio

> **Mobile & Full-Stack Developer** specializing in React Native, Expo, Next.js, TypeScript, Node.js, and MongoDB.

A premium, modern, fully responsive developer portfolio website engineered with Next.js App Router, Tailwind CSS, and Framer Motion. Inspired by clean editorial developer portfolios such as [kenil.me](https://kenil.me/).

---

## 🌟 Highlights & Key Features

- **Dark, Editorial Aesthetic**: Obsidian dark canvas (`#08090d`) with subtle ambient background glows, refined micro-borders, and glassmorphism.
- **Dynamic Hero Section**: Real-time rotating specialization titles, "Available for New Opportunities" live status beacon, immediate CTAs, and smooth scroll indicators.
- **Narrative About Me**: Practical, recruiter-friendly profile highlighting mobile architectures, REST APIs, and role-based permissions without inflated stats.
- **Categorized Technical Skills**: Interactive category pills covering Frontend & Mobile, Backend & Database, State & Data Persistence, and Tools & Ecosystem.
- **Experience Timeline**: Vertical timeline detailing production delivery at **KVT Media** and internship at **SDLC Corp** with exact technologies, responsibilities, and key achievements.
- **Featured Projects & Interactive Modals**: Dedicated showcase cards for all 5 enterprise and production projects with interactive modals containing Overview, Problem Solved, Key Features, Engineering Contributions, and Repository links.
- **Education & Credentials**: MCA (SPPU) and BCS (BAM University) qualifications alongside freeCodeCamp & SoloLearn certifications.
- **Direct Recruiter Channels**: Direct Email trigger, instant WhatsApp message link, direct phone contact, LinkedIn, and GitHub links.
- **Resume Hub**: Instant downloadable resume asset (`/Sachin_Bedke_Resume.pdf`) and dedicated print-ready route at `/resume`.
- **Search Engine Optimization (SEO)**: Preconfigured OpenGraph metadata, JSON-LD structured schema (`Person`), `sitemap.xml`, and `robots.txt`.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (App Router, Turbopack, React 19) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (Strict type-checking) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) v4 |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) & Hand-crafted Vector SVGs |
| **Deployment** | [Vercel](https://vercel.com/) (100% Free Tier, Zero Environment Variables Required) |

---

## 📂 Project Architecture

```text
my-portfolio/
├── app/
│   ├── favicon.ico
│   ├── globals.css          # Design tokens, glassmorphism, scrollbars
│   ├── layout.tsx           # SEO metadata, OpenGraph, viewport, font configuration
│   ├── page.tsx             # Main portfolio assembly + JSON-LD schema
│   ├── resume/
│   │   └── page.tsx         # Dedicated web & print-ready resume view
│   ├── robots.ts            # Search engine crawler directives
│   └── sitemap.ts           # Dynamic sitemap generator
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with active section spy & mobile drawer
│   │   └── Footer.tsx       # Brand footer with quick links and copyright
│   ├── sections/
│   │   ├── Hero.tsx         # First-screen hero with rotating title & CTAs
│   │   ├── About.tsx        # Bio & professional highlights
│   │   ├── Skills.tsx       # Categorized skills grid with filters
│   │   ├── Experience.tsx   # Vertical professional timeline
│   │   ├── Projects.tsx     # Featured project grid with modals
│   │   ├── Education.tsx    # Academic background cards
│   │   ├── Certifications.tsx # Certified credentials
│   │   └── Contact.tsx      # Contact cards, WhatsApp link, mailto form
│   └── ui/
│       ├── BackgroundGlow.tsx # Subtle ambient glow lights
│       ├── Icons.tsx        # Zero-dependency SVG brand icons (GitHub, LinkedIn)
│       ├── ProjectModal.tsx # Accessible project details modal
│       └── SectionHeader.tsx # Editorial-style section headings
├── data/
│   ├── certifications.ts    # Certifications data
│   ├── education.ts         # Education credentials data
│   ├── experience.ts        # Work history & responsibilities
│   ├── profile.ts           # Personal info, bio, status, contact details
│   ├── projects.ts          # Project metadata, problems solved, contributions
│   └── skills.ts            # Categorized technical skill definitions
├── public/
│   └── Sachin_Bedke_Resume.pdf # Valid downloadable resume document
└── package.json
```

---

## 💻 Local Development Setup

### 1. Prerequisites
- **Node.js**: v18.18.0 or newer (v20+ recommended)
- **npm**: v9 or newer

### 2. Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/sachinbedke/my-portfolio.git
cd my-portfolio
npm install
```

> **Note for Windows PowerShell users:** If script execution policy blocks `npm`, run `npm.cmd install` instead.

### 3. Start Development Server
```bash
npm run dev
```

Open your browser at [http://localhost:3000](http://localhost:3000) to view the live site.

---

## 🚀 Production Build Verification

To verify the production build locally:

```bash
# Run type checking and static generation
npm run build

# Start local production server
npm run start
```

To run ESLint:
```bash
npm run lint
```

---

## 🌐 Free Deployment Guide: GitHub + Vercel

This portfolio is configured to deploy for **100% free** on Vercel with zero required paid APIs, zero backend servers, and zero mandatory environment variables.

### Step 1: Push Code to GitHub

1. Initialize git and commit your files (if not already done):
   ```bash
   git add .
   git commit -m "feat: complete Sachin Bedke developer portfolio"
   ```

2. Create a new repository on GitHub:
   - Go to [github.com/new](https://github.com/new).
   - Name it `my-portfolio` or `sachin-bedke-portfolio`.
   - Set visibility to **Public** (or Private).
   - Do **not** initialize with a README (one is already present).

3. Link and push to your GitHub remote:
   ```bash
   git branch -M main
   git remote add origin https://github.com/sachinbedke/my-portfolio.git
   git push -u origin main
   ```

---

### Step 2: Deploy to Vercel (Free)

1. **Sign in to Vercel**:
   - Go to [vercel.com](https://vercel.com/) and sign in with your GitHub account.

2. **Import Project**:
   - Click **"Add New..."** -> **"Project"**.
   - Under "Import Git Repository", find your repository (`my-portfolio`) and click **"Import"**.

3. **Configure Project Settings**:
   - **Framework Preset**: Next.js (automatically detected).
   - **Root Directory**: `./` (leave default).
   - **Build Command**: `next build` (leave default).
   - **Output Directory**: `.next` (leave default).
   - **Environment Variables**: None needed!

4. **Deploy**:
   - Click **"Deploy"**.
   - Vercel will build and deploy the portfolio in under 1 minute.
   - You will receive a live production URL (e.g., `https://my-portfolio-sachinbedke.vercel.app`).

5. **(Optional) Add a Custom Domain**:
   - In your Vercel project dashboard, navigate to **Settings** -> **Domains**.
   - Enter your custom domain (e.g., `sachinbedke.dev`).
   - Follow Vercel's DNS instructions to add the CNAME / A records in your domain registrar.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
Feel free to customize it for your personal use!
