# Twins Brother Tours and Travels Website

A modern, responsive static website for Twins Brother Tours and Travels, showcasing Nepal's tourism offerings.

## Features

- Fully responsive design using Flexbox and Grid
- Modern and clean user interface
- Interactive elements with smooth animations
- Mobile-friendly navigation
- Optimized for performance
- No backend dependencies

## Project Structure

```
src/
├── index.html          # Main HTML file
├── styles/
│   └── style.css      # Main stylesheet
├── js/
│   └── script.js      # JavaScript functionality
└── assets/            # Images and media files
    ├── logo.png
    ├── hero-bg.jpg
    └── ...
```

## Setup Instructions

1. Clone the repository:
```bash
git clone [repository-url]
cd twins-brother-tours-travels
```

2. Add required images:
- Place all required images in the `src/assets/` directory
- See `src/assets/README.md` for image requirements and guidelines

3. Install dependencies and start development server:
```bash
npm install
npm run dev
```

## Customization

### Colors
The website uses CSS variables for easy color customization. Edit the following variables in `src/styles/style.css`:
```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #e67e22;
    --accent-color: #3498db;
    --text-color: #333;
    --light-bg: #f9f9f9;
    --white: #ffffff;
}
```

### Content
1. Update text content in `src/index.html`
2. Modify tour packages, destinations, and testimonials as needed
3. Update contact information and social media links

### Images
1. Replace placeholder images in the `src/assets/` directory
2. Ensure new images match recommended dimensions
3. Optimize images for web use

## Browser Support

The website is compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Development

### Prerequisites
- Node.js (latest LTS version)
- npm or yarn

### Development Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Credits

- Font Awesome for icons
- Images: See attribution in `src/assets/README.md`

## License

This project is licensed under the MIT License - see the LICENSE file for details.
