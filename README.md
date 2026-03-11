# Modest Diaries - Islamic Website

A modern, elegant Vue.js 3 + Vite website celebrating the beauty of modesty and hijab in Islam. The site features beautiful Islamic-inspired design with soft, elegant colors and comprehensive educational content.

## Features

- ✨ **Modern Vue 3 + Vite** - Fast, responsive web framework
- 🎨 **Elegant Islamic Design** - Soft colors (cream, beige, soft green, gold)
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🗺️ **Vue Router** - Multi-page navigation
- 🎯 **TailwindCSS** - Utility-first CSS framework
- ✨ **Smooth Animations** - Hover effects and scroll animations
- 📸 **Responsive Gallery** - Hijab styles showcase
- 📖 **Educational Content** - Quranic verses, Hadith, and Islamic wisdom

## Project Structure

```
src/
├── components/
│   ├── Navbar.vue          # Navigation bar with router links
│   ├── Footer.vue          # Footer with copyright
│   ├── HeroSection.vue     # Hero banner with CTA
│   ├── QuoteBlock.vue      # Quranic verses & Hadith display
│   ├── HijabGallery.vue    # Gallery of hijab styles
│   └── ArticleCard.vue     # Blog article cards
├── pages/
│   ├── Home.vue            # Home page
│   ├── AboutHijab.vue      # About hijab page
│   ├── Modesty.vue         # Importance of modesty
│   ├── QuranHadith.vue     # Quranic guidance
│   ├── HijabStyles.vue     # Hijab styles gallery
│   └── Blog.vue            # Blog page
├── router/
│   └── index.js            # Vue Router configuration
├── assets/
│   ├── main.css            # Tailwind imports
│   └── images/             # Image assets
├── App.vue                 # Root component
└── main.js                 # App entry point
```

## Pages

1. **Home** - Hero section with introduction to hijab and modesty
2. **About Hijab** - Detailed explanation of hijab's meaning and significance
3. **Modesty** - Benefits and importance of modesty for all believers
4. **Quran & Hadith** - Islamic verses and prophetic traditions
5. **Hijab Styles** - Gallery showcasing different hijab styles
6. **Blog** - Articles on personal experiences and Islamic values

## Color Palette

- **Cream**: `#FFF8E7` - Primary background
- **Beige**: `#F5E6D3` - Secondary background
- **Soft Green**: `#9DB98E` - Text and accents
- **Gold**: `#D4AF37` - Highlights and CTAs

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will open at `http://localhost:5173/`

## Customization

### Adding Images

Replace placeholder images in `src/assets/images/`:
- `hijab-hero.jpg` - Hero section image
- `hijab-about.jpg` - About Hijab page image
- `hijab-classic.jpg`, `hijab-khimar.jpg`, `hijab-shayla.jpg`, `hijab-chador.jpg`, `hijab-niqab.jpg` - Gallery images

### Tailwind Colors

Edit `tailwind.config.js` to customize colors:

```js
colors: {
  cream: '#FFF8E7',
  beige: '#F5E6D3',
  'soft-green': '#9DB98E',
  gold: {
    50: '#FFFBF0',
    500: '#D4AF37',
    600: '#C9A227',
    700: '#9D892A',
  },
}
```

### Adding Content

Edit pages in `src/pages/` to add your own content. Components are reusable and support props.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next generation frontend tooling
- **Vue Router 4** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **PostCSS** - CSS transformations

## Deploy to Production

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

## License

© 2026 Modest Diaries. All rights reserved.

## About

Modest Diaries is dedicated to spreading awareness about the beauty and importance of hijab and modesty in Islam. It aims to provide a respectful, educational platform for learning about Islamic values.

---

For more information about Islam and hijab, visit credible Islamic sources and scholars.
# ModestDiaries
