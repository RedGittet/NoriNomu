# NoriNomu Project - Copilot Instructions

## Project Overview
NoriNomu is a modern Japanese food delivery web application that connects users with authentic local Japanese cuisine including sushi, ramen, udon, tempura, and more.

## Design System

### Color Palette
- **Primary Red:** #C41E3A (Brand color, Japanese heritage)
- **Primary Dark:** #8B1528 (Hover states)
- **Secondary Green:** #9CAF88 (Fresh ingredients)
- **Accent Gold:** #D4AF37 (Premium feel)
- **Off-White:** #F8F6F1 (Clean background)
- **Dark Text:** #2C3E50 (Readability)

### Key Features Implemented
1. ✅ Responsive Navigation with mobile menu toggle
2. ✅ Category-based menu organization (8 categories)
3. ✅ Location-based delivery selection
4. ✅ Search functionality with debouncing
5. ✅ Add to cart with localStorage persistence
6. ✅ Toast notifications for user feedback
7. ✅ Intersection Observer for performance optimization
8. ✅ WCAG AA accessibility compliance
9. ✅ Mobile-first responsive design

### Project Structure
```
NoriNomu/
├── index.html          # HTML5 boilerplate with semantic markup
├── css/
│   └── styles.css      # Complete design system with responsive breakpoints
├── js/
│   └── app.js          # Main application logic with cart management
├── .vscode/
│   └── settings.json   # Live Server & formatting configuration
├── .github/
│   └── copilot-instructions.md
├── .gitignore          # Git ignore patterns
└── README.md           # Project documentation
```

## Development Guidelines

### JavaScript Features
- **Cart Management:** localStorage-based persistence
- **Search:** Debounced search across all menu items
- **Location Selection:** Persists user preference
- **Notifications:** Toast-style feedback for user actions
- **Performance:** Intersection Observer for lazy rendering

### CSS/Accessibility
- WCAG AA color contrast ratios
- Keyboard navigation support
- Focus visible outlines
- Semantic HTML structure
- ARIA labels and roles
- Reduced motion support

### Mobile Responsiveness
- Breakpoints: 768px (tablet) and 480px (mobile)
- Touch-friendly button sizes (minimum 44x44px)
- Flexible grid layout with auto-fill
- Hamburger menu for mobile navigation

## How to Run

### Using Live Server (Recommended)
1. Open the project in VS Code
2. Right-click on `index.html` and select "Open with Live Server"
3. Browser will open on `http://localhost:5500`

### Manual Setup
1. Open `index.html` in your browser
2. All functionality works without a build process

## Future Enhancement Ideas
- Add backend API integration
- Implement user authentication
- Add order tracking
- Restaurant filtering
- Ratings and reviews
- Payment integration
- PWA installation capability
- Real-time notifications

## Accessibility Checklist
- ✅ Semantic HTML structure
- ✅ ARIA labels and roles
- ✅ Keyboard navigation
- ✅ Color contrast compliance
- ✅ Focus indicators
- ✅ Alternative text for emojis
- ✅ Screen reader support

## Code Standards
- Use semantic HTML5 elements
- Follow CSS custom properties for theming
- Implement debouncing for search
- Use localStorage for client-side persistence
- Add comments for complex logic
- Maintain responsive design patterns
