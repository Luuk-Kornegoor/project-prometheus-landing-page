# Project Prometheus - Landing Page

A futuristic, cinematic landing page for Project Prometheus, inspired by Marvel aesthetics with electric blue and gold color schemes.

## Features

- **Hero Section**: Full-screen hero with animated particles, lens flare effects, and glowing title
- **Responsive Design**: Mobile-friendly layout that adapts to all screen sizes
- **Smooth Animations**: CSS animations and JavaScript-powered particle effects
- **Dynamic Particles**: Canvas-based particle system in the hero section
- **Interactive Forms**: Sign-up and registration pages with form validation
- **Modern Typography**: Bebas Neue for headings, Open Sans for body text
- **Accessibility**: Semantic HTML and proper contrast ratios

## Folder Structure

```
project-prometheus/
├── index.html                 # Main landing page
├── css/
│   ├── styles.css            # Base styles and variables
│   ├── hero.css              # Hero section styles
│   ├── sections.css          # Content sections styles
│   └── responsive.css        # Media queries
├── js/
│   ├── particles.js          # Particle system
│   ├── animations.js         # Scroll and interaction animations
│   └── main.js               # Main application logic
├── assets/
│   ├── images/               # Background and section images
│   ├── fonts/                # Custom fonts
│   └── icons/                # Social media icons
├── pages/
│   ├── signup.html           # Sign-up form page
│   └── registration.html     # Registration form page
└── README.md                 # This file
```

## Getting Started

1. **Clone the repository** or download the files
2. **Open `index.html`** in a web browser
3. **Customize images** by replacing files in `assets/images/`
4. **Update social links** in the footer section

## Customization

### Colors
Edit the CSS variables in `css/styles.css`:
```css
:root {
    --primary-blue: #00BFFF;
    --primary-gold: #FFD700;
    --dark-gray: #1C1C1C;
}
```

### Typography
The page uses Google Fonts:
- **Headings**: Bebas Neue (Bold, Uppercase)
- **Body**: Open Sans (Clean, Professional)

### Form Handling
Update the form submission handler in `js/main.js` to connect to your backend API.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Optimize all images before deployment
- Consider lazy-loading for below-the-fold images
- Minify CSS and JavaScript for production
- Use a CDN for assets

## License

This project is part of Project Prometheus.
