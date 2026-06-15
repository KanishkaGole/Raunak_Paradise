# Raunak Paradise - Premium Housing Society Digital Experience

A cinematic, scroll-driven website for Raunak Paradise Cooperative Housing Society (CHS) built with modern web technologies and cutting-edge animations.

## 📋 Description

Raunak Paradise is a premium digital experience platform designed to showcase a cooperative housing society's amenities, architecture, and vision. The website features immersive scroll-driven animations, parallax effects, and an interactive showcase of the community.

## ✨ Features

- **Cinematic Hero Section** – Engaging landing with smooth scroll interactions
- **Building Showcase** – Parallax animations with animated counters displaying key statistics
- **Multimedia Integration** – Fullscreen video sections for property showcase
- **Amenities Display** – Infinite marquee carousel showcasing facility highlights
- **Image Gallery** – Masonry layout with lightbox viewing
- **Committee Section** – Horizontal scrolling team member profiles
- **Digital Roadmap** – Timeline-based future vision presentation
- **Contact Integration** – Interactive contact section with map embed
- **Responsive Design** – Optimized for all device sizes
- **Smooth Scrolling** – Lenis-powered smooth scroll interactions
- **Glass Morphism UI** – Modern frosted glass design elements

## 🛠 Tech Stack

- **Framework**: Next.js 16.2.9
- **Language**: TypeScript 5
- **Styling**: TailwindCSS 4, PostCSS
- **Animation Libraries**: GSAP 3.15.0, Framer Motion 12.40.0, @gsap/react 2.1.2
- **Scroll Effects**: Lenis 1.3.23
- **React Utilities**: React 19.2.4, react-intersection-observer 10.0.3
- **Development**: ESLint 9, Next.js ESLint Config

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/KanishkaGole/Raunak_Paradise.git
   cd Raunak_Paradise/app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment (if needed)**
   - Add any API keys to `.env.local` (not included in repo)

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Navigate to `http://localhost:3000`

## 🚀 Usage

### Development Server
```bash
npm run dev
```
Runs the Next.js development server with hot-reload on file changes.

### Build for Production
```bash
npm run build
```
Creates an optimized production build.

### Start Production Server
```bash
npm start
```
Starts the application in production mode.

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality.

## 📁 Folder Structure

```
app/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (metadata, providers)
│   │   ├── page.tsx                # Homepage composition
│   │   └── globals.css             # Global styles & Tailwind directives
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx          # Navigation bar
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx     # Landing section with animations
│   │   │   ├── BuildingShowcase.tsx # Building showcase with counters
│   │   │   ├── VideoSection.tsx    # Fullscreen video embed
│   │   │   ├── AmenitiesSection.tsx # Amenities marquee carousel
│   │   │   ├── GallerySection.tsx  # Masonry gallery with lightbox
│   │   │   ├── CommitteeSection.tsx # Committee member profiles
│   │   │   ├── FutureVision.tsx    # Timeline of future developments
│   │   │   └── ContactSection.tsx  # Contact form & map embed
│   │   │
│   │   └── ui/
│   │       ├── AnimatedCounter.tsx # Counting animation component
│   │       └── SmoothScrollProvider.tsx # Lenis scroll context
│   │
│   └── lib/
│       └── constants.ts            # Configuration & content data
│
├── public/
│   └── assets/                     # Static images and media
│       ├── committee/              # Committee member photos
│       └── images/                 # Gallery and showcase images
│
├── package.json                    # Dependencies & scripts
├── tsconfig.json                   # TypeScript configuration
├── next.config.ts                  # Next.js configuration
├── tailwind.config.ts              # Tailwind CSS configuration
├── postcss.config.mjs              # PostCSS configuration
└── eslint.config.mjs               # ESLint rules
```

## 👥 Contributors

- **Kanishka Gole** – [GitHub Profile](https://github.com/KanishkaGole)

## 📄 License

This project is licensed under the MIT License – see the LICENSE file for details.

## 🔗 Links

- **GitHub Repository**: [Raunak_Paradise](https://github.com/KanishkaGole/Raunak_Paradise)
- **Developer Email**: kanishkag2020@gmail.com

---

**Note**: This is a premium housing society digital experience platform. All content, designs, and branding are subject to the organization's intellectual property rights.
