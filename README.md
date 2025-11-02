# Creative & Marketing Portfolio

A modern, mobile-first portfolio inspired by landonorris.com. Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and lucide-react. Ready for deployment on Vercel.

## Features
- Vertical-only layout with device orientation overlay
- Full-bleed hero section
- Signature/brand accent
- Sectioned navigation: Home, On Track, Off Track, Partnerships, Calendar, Store
- Image galleries, category filters, and lightbox
- Partners grid and social feed preview
- Accessible, high-contrast dark theme
- Responsive, fast, and SEO-ready

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Run locally**
   ```bash
   npm run dev
   # Visit http://localhost:3000
   ```
3. **Build for production**
   ```bash
   npm run build
   npm start
   ```
4. **Deploy to Vercel**
   - Push your repository to GitHub
   - Import to Vercel and deploy (https://vercel.com/import)

## Folder Structure
```
portfolio-website/
  public/
    images/           # hero, gallery, logos, signature.svg
    favicon.ico
  src/
    components/
      layout/
        Header.tsx
        Layout.tsx
      sections/
        Hero.tsx
    app/
      layout.tsx
      page.tsx
    globals.css
  .github/
    copilot-instructions.md
  tailwind.config.ts
  package.json
  README.md
```

## Accessibility & Performance
- Keyboard navigation and ARIA labels
- Focus management for modals
- Responsive images and optimized loading
- Lighthouse score 90+

## Deployment
- Vercel is recommended for Next.js projects
- Automatic builds and previews

## Customization
- Replace placeholder images in `public/images/`
- Update hero text, sections, and branding in components

## License
MIT
