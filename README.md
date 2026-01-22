# 3D Portfolio

A stunning, interactive 3D portfolio website built with React, Three.js, and Framer Motion. Features immersive 3D models, smooth animations, and a modern UI showcasing professional experience and projects.

![Portfolio Preview](public/logo.svg)

## ✨ Features

- **Interactive 3D Models** - Rendered desktop PC and planet models using Three.js and React Three Fiber
- **Smooth Animations** - Powered by Framer Motion for fluid transitions and micro-interactions
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices using Tailwind CSS
- **Contact Form** - Integrated email functionality using EmailJS
- **Dynamic Timeline** - Visual experience timeline with company details and role descriptions
- **Project Showcase** - Gallery of portfolio projects with tags and live links
- **Tech Stack Display** - Interactive technology sphere showcasing skills

## 🛠️ Tech Stack

### Core
- **React 18.2** - UI library
- **Vite 5.0** - Build tool and dev server
- **React Router DOM 6.21** - Client-side routing

### 3D Graphics
- **Three.js 0.160** - 3D graphics library
- **@react-three/fiber 8.15** - React renderer for Three.js
- **@react-three/drei 9.92** - Helper components for React Three Fiber
- **maath 0.10** - Math utilities for 3D animations

### Animation & UI
- **Framer Motion 10.16** - Animation library
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **react-tilt 1.0** - Tilt effect for cards
- **react-vertical-timeline-component 3.6** - Timeline component

### Utilities
- **@emailjs/browser 3.11** - Email service integration

## 📂 Project Structure

```
3D-portfolio/
├── public/
│   ├── desktop_pc/          # 3D model files for desktop computer
│   ├── planet/               # 3D model files for planet
│   └── logo.svg
├── src/
│   ├── assets/               # Images and icons
│   │   ├── tech/            # Technology logos
│   │   ├── company/         # Company logos
│   │   └── projects/        # Project screenshots
│   ├── components/
│   │   ├── canvas/          # 3D canvas components
│   │   │   ├── Ball.jsx     # Animated tech balls
│   │   │   ├── Computers.jsx # Desktop PC model
│   │   │   ├── Earth.jsx    # Planet model
│   │   │   └── Stars.jsx    # Starfield background
│   │   ├── About.jsx        # About section
│   │   ├── Contact.jsx      # Contact form
│   │   ├── Experience.jsx   # Work experience timeline
│   │   ├── Hero.jsx         # Hero section
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Tech.jsx         # Technology showcase
│   │   └── Works.jsx        # Projects showcase
│   ├── constants/
│   │   └── index.js         # Portfolio data (experience, projects, etc.)
│   ├── hoc/
│   │   └── SectionWrapper.jsx # Higher-order component for sections
│   ├── utils/
│   │   └── motion.js        # Animation variants
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── styles.js            # Shared styles
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm

### Installation

1. Clone the repository
```bash
git clone https://gitlab.com/albert_em/3d-portfolio.git
cd 3d-portfolio
```

2. Install dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables (for EmailJS)

Create a `.env` file in the root directory:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Get your EmailJS credentials from [EmailJS Dashboard](https://www.emailjs.com/)

4. Start the development server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎨 Customization

### Update Portfolio Content

Edit the data in `src/constants/index.js` to customize:

- **Navigation Links** - Update `navLinks` array
- **Services** - Modify `services` array
- **Technologies** - Add/remove tech stack items in `technologies`
- **Experience** - Update work history in `experiences`
- **Projects** - Showcase your projects in `projects` array

### Styling

- **Colors** - Modify `tailwind.config.js` for theme colors
- **Styles** - Update `src/styles.js` for consistent styling patterns
- **Animations** - Customize motion variants in `src/utils/motion.js`

### 3D Models

Replace models in the `public/` directory with your own GLTF files. Update the paths in the respective canvas components.

## 📱 Sections Overview

1. **Hero** - Animated introduction with 3D desktop model
2. **About** - Overview of skills and services offered
3. **Experience** - Interactive timeline of work history
4. **Tech Stack** - 3D animated spheres displaying technologies
5. **Projects** - Portfolio of work with descriptions and links
6. **Contact** - Email contact form with validation

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

### Deploy to Services

**Vercel**
```bash
vercel --prod
```

**Netlify**
```bash
netlify deploy --prod --dir=dist
```

**GitLab Pages**
- Update `.gitlab-ci.yml` if needed
- Push to GitLab and CI/CD will handle deployment

## 🐛 Known Issues

- 3D models may take time to load on slower connections
- Some animations may be laggy on older mobile devices

## 🔮 Future Enhancements

- [ ] Add dark/light theme toggle
- [ ] Implement blog section
- [ ] Add more interactive 3D elements
- [ ] Optimize 3D model loading with progressive enhancement
- [ ] Add unit and integration tests
- [ ] Implement i18n for multi-language support

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Albert**
- Frontend Developer specializing in React and Web3
- Portfolio: [Live Demo](https://your-portfolio-url.com)
- GitLab: [@albert_em](https://gitlab.com/albert_em)

## 🙏 Acknowledgments

- 3D Models from [Sketchfab](https://sketchfab.com/)
- Design inspiration from modern portfolio trends
- Built with love using React and Three.js

---

⭐ Star this repo if you find it helpful!
