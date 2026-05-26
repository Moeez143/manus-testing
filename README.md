# Jacob Karp Portfolio - Manus Testing Project

A pixel-perfect, responsive portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. This project showcases a modern, professional homepage with smooth navigation, custom design system, and fully responsive layouts.

## 🚀 Features

### Core Technologies
- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

### Design System
- **Custom CSS Variables** - Centralized design tokens
- **Responsive Design** - Mobile-first approach
- **Smooth Animations** - Engaging transitions and effects
- **Pixel-Perfect Layout** - Precise spacing and typography

### Sections Included

1. **Header** 
   - Sticky navigation with smooth scroll
   - Mobile hamburger menu
   - Active link highlighting

2. **Hero Section**
   - Eye-catching headline with gradient text
   - Call-to-action buttons
   - Animated background elements

3. **About Section**
   - Professional background
   - Skills showcase with badges
   - Statistics cards

4. **Services Section**
   - 6 service cards
   - Hover effects and animations
   - Icon-based design

5. **Portfolio Section**
   - Project showcase grid
   - Category tags
   - Project descriptions

6. **Contact Section**
   - Contact form
   - Contact information
   - Social media links

7. **Footer**
   - Quick links
   - Services list
   - Social connections
   - Copyright information

## 📁 Project Structure

```
manus-testing-project/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── styles/
│   │   ├── variables.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── about.css
│   │   ├── services.css
│   │   ├── portfolio.css
│   │   ├── contact.css
│   │   └── footer.css
│   ├── constants/
│   │   └── config.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── public/
│   └── favicon.svg
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## 🎨 Design System

### Colors
```css
--color-primary: #1a1a1a;
--color-secondary: #ffffff;
--color-accent: #ff6b35;
--color-accent-light: #ffa500;
--color-text-dark: #2c2c2c;
--color-text-light: #666666;
--color-bg-light: #f5f5f5;
--color-border: #e0e0e0;
```

### Spacing Scale
```css
--spacing-xs: 8px;
--spacing-sm: 12px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
--spacing-2xl: 48px;
--spacing-3xl: 64px;
```

### Typography
- **Display Font**: Poppins (bold headings)
- **Body Font**: Inter (regular text)
- **Font Sizes**: 12px - 48px scale

### Breakpoints
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px+

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ or pnpm 7+
- Git

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/Moeez143/manus-testing.git
cd manus-testing
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Start development server**
```bash
pnpm run dev
# or
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Build & Deploy

### Build for Production
```bash
pnpm run build
# or
npm run build
```

The optimized build will be generated in the `dist/` folder.

### Preview Build
```bash
pnpm run preview
# or
npm run preview
```

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Responsive typography
- Touch-friendly navigation

### Smooth Navigation
- Header navigation links scroll to sections
- Sticky header with shadow effect
- Mobile hamburger menu
- Smooth scroll behavior

### Performance
- Optimized bundle size (203.87 KB gzipped)
- Fast development server with HMR
- Efficient CSS with Tailwind
- Tree-shaking with Vite

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance

## 🔧 Customization

### Modifying Colors
Edit `/src/index.css` CSS variables section:
```css
:root {
  --color-accent: #ff6b35;
  --color-accent-light: #ffa500;
  /* ... other variables */
}
```

### Updating Content
Edit individual component files in `/src/components/`:
- `Header.tsx` - Navigation links
- `Hero.tsx` - Hero content
- `About.tsx` - About section
- `Services.tsx` - Services list
- `Portfolio.tsx` - Portfolio items
- `Contact.tsx` - Contact form
- `Footer.tsx` - Footer content

### Adding New Sections
1. Create a new component in `/src/components/`
2. Create corresponding styles in `/src/styles/`
3. Import and add to `App.tsx`

## 📝 Scripts

```bash
# Development
pnpm run dev          # Start dev server

# Building
pnpm run build        # Build for production
pnpm run preview      # Preview production build

# Linting
pnpm run lint         # Run ESLint
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is private and proprietary.

## 👤 Author

**Jacob Karp** - Creative Designer & Developer

- Email: hello@jacobkarp.com
- Location: San Francisco, CA

## 🤝 Contributing

This is a personal portfolio project. For modifications or improvements, please create a new branch and submit a pull request.

## 📞 Support

For issues or questions, please create an issue in the repository or contact directly.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
