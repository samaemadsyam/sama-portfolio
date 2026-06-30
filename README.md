# Sama Emad — Portfolio Website

A complete professional Angular portfolio built from CV data.

## 🚀 Tech Stack
- **Angular 19** (Standalone Components)
- **Bootstrap 5** (Responsive layout)
- **SCSS** (Custom design system with CSS variables)
- **Angular Router** (Lazy-loaded routes)
- **Reactive Forms** (Contact form with validation)

## 📁 Project Structure
```
src/app/
├── core/
│   ├── models/        # TypeScript interfaces
│   └── services/      # Portfolio data, Theme, ScrollReveal
├── shared/
│   └── components/    # Navbar, Footer, Loading, ScrollToTop
└── features/
    ├── home/          # Hero + featured projects
    ├── about/         # Bio + languages
    ├── skills/        # Skill bars with categories
    ├── projects/      # Project list + detail (dynamic routing)
    ├── experience/    # Timeline layout
    ├── education/     # Education + certificates
    └── contact/       # Reactive form with validation
```

## 🛠️ Setup & Run

```bash
npm install
ng serve
```

Open http://localhost:4200

## 🏗️ Build for Production

```bash
ng build --configuration=production
```

## ✨ Features
- Dark / Light mode toggle
- Scroll reveal animations
- Skill progress bars with animation
- Project filtering by category
- Dynamic project detail pages
- Reactive contact form with validation
- Download CV button
- Mobile-responsive navbar
- Scroll to top button
- SEO meta tags
