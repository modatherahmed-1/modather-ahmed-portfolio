# Modather Ahmed — Personal Developer Portfolio

Personal portfolio website for **Modather Ahmed**, a Junior Backend Developer and Computer Science student at the Faculty of Computers and Information, Menoufia University.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Framer Motion** (respects `prefers-reduced-motion`)
- **Lucide Icons**

## Scripts

```bash
# Start local development server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```

## Project Structure

```text
src/
├── assets/
│   └── modather-ahmed.jpg    # Authentic profile portrait
├── components/
│   ├── About.tsx             # About Me section & PHP profile card
│   ├── BackgroundCanvas.tsx  # Blueprint grid & ambient glow orbs
│   ├── BrandMark.tsx         # MA monogram & wordmark
│   ├── Contact.tsx           # Contact panel with copy-to-clipboard & links
│   ├── CurrentFocus.tsx      # What I'm Focused On grid
│   ├── Education.tsx         # Education timeline card
│   ├── Footer.tsx            # Minimal footer & back-to-top
│   ├── Hero.tsx              # Hero section & framed portrait
│   ├── Navbar.tsx            # Sticky glass navbar & mobile menu
│   ├── Projects.tsx          # Featured Projects alternating layouts
│   ├── ProjectVisuals.tsx    # Interactive RBAC & REST API visuals
│   ├── ScrollProgress.tsx    # Spring-smoothed scroll bar
│   ├── SectionHeading.tsx    # Editorial section header
│   ├── Skills.tsx            # Categorized Technical Skills bento grid
│   └── SpotlightCard.tsx     # Cursor-tracking blue spotlight card
├── data/
│   └── portfolio.ts          # All portfolio content & links
├── App.tsx
├── index.css
└── main.tsx
```
