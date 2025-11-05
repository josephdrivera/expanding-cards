# Expanding Cards - Travel Destinations Gallery

**Developer:** [josephdrivera.dev](https://josephdrivera.dev)

A responsive, interactive gallery showcasing iconic travel destinations with smooth expanding card animations.

## Features

- **Responsive Grid Layout** - Adapts seamlessly from desktop to mobile
- **Smooth Animations** - Hover and active states with elegant transitions
- **Photo Credits** - Each destination links to the original Unsplash photo
- **Accessibility** - Keyboard navigation and semantic HTML structure
- **Mobile Optimized** - Touch-friendly with reduced panel count on small screens

## Technologies

- **HTML5** - Semantic markup with header/main structure
- **CSS3** - Grid layout, custom properties, gradient overlays
- **Vanilla JavaScript** - No dependencies, efficient DOM interactions

## Local Development

```bash
# Start local server
python3 -m http.server 8000

# Open in browser
open http://localhost:8000
```

## Deployment

This static site can be deployed to any web server:

### Netlify
1. Push to GitHub repository
2. Connect Netlify to your repo
3. Deploy automatically on push

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Configure domain in Vercel dashboard

### GitHub Pages
1. Enable Pages in repository settings
2. Select source branch (usually `main` or `master`)
3. Site deploys to `https://username.github.io/repo-name`

### Traditional Hosting
Upload the entire folder contents to any web server supporting static files.

## File Structure

```
Expanding Cards/
├── index.html          # Main HTML structure
├── style.css           # Complete styling and animations
├── script.js           # Interactive functionality
└── README.md           # This documentation
```

## Customization

- **Add destinations**: Duplicate `<article class="panel">` elements
- **Change colors**: Modify CSS custom properties in `:root`
- **Adjust breakpoints**: Update media queries in `style.css`
- **Animation timing**: Change transition durations in CSS

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

Free to use. Photos are sourced from Unsplash - check individual photo licenses for commercial use.
