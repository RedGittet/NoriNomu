# 🍣 NoriNomu - Authentic Japanese Food Delivery

> Craving authentic Japanese flavours? Browse, pick, and get your favourites delivered fresh from the best local eateries!

## 📋 Project Overview

NoriNomu is a modern, responsive web application that connects food enthusiasts with high-quality Japanese cuisine. Users can browse curated menus across 8 categories, select their delivery location, and manage their orders with an intuitive interface.

### 🎯 Key Value Propositions
- **Authentic Cuisine:** Sushi, sashimi, ramen, udon, tempura, donburi, yakitori, and appetizers
- **Fast Delivery:** Quick service from vetted local eateries
- **Intuitive Navigation:** Category-based browsing with location selection
- **Seamless Experience:** Responsive design optimized for all devices
- **User-Centric:** Accessibility-first design approach

## 🎨 Design System

### Color Palette
| Color | Hex | Purpose |
|-------|-----|---------|
| Primary Red | #C41E3A | Brand identity, CTAs, hover states |
| Primary Dark | #8B1528 | Darker red for interaction feedback |
| Sage Green | #9CAF88 | Fresh ingredients, secondary accents |
| Accent Gold | #D4AF37 | Premium experience, hero button |
| Off-White | #F8F6F1 | Clean, modern background |
| Dark Slate | #2C3E50 | Primary text, high contrast |

### Typography
- **Primary Font:** Segoe UI, Tahoma (System fonts for performance)
- **Accent Font:** Georgia (Elegant headers)
- **Base Size:** 16px with scalable rem units

## ✨ Features

### 🌐 Navigation
- **Sticky Header:** Always accessible with logo and mobile menu toggle
- **Category Tabs:** Quick access to 8 menu categories
- **Location Selector:** Choose delivery area with persistent storage
- **Mobile Menu:** Hamburger navigation for smaller screens

### 🔍 Search & Discovery
- **Real-time Search:** Debounced search across dish names and descriptions
- **Instant Filtering:** Dynamic category filtering
- **Emoji Indicators:** Visual categorization for quick scanning

### 🛒 Cart Management
- **Add to Cart:** One-click ordering with validation
- **LocalStorage Persistence:** Cart survives page reloads
- **Toast Notifications:** Real-time feedback on user actions
- **Location Required:** Checkout blocked until location selected

### 📱 Responsive Design
| Breakpoint | Behavior |
|-----------|----------|
| Desktop (1200px+) | Full horizontal layout, 4-column grid |
| Tablet (768px-1199px) | Flexible columns, optimized spacing |
| Mobile (480px-767px) | Single column grid, stacked navigation |
| Small Mobile (<480px) | Minimal spacing, touch-friendly buttons |

### ♿ Accessibility
- **WCAG AA Compliance:** Color contrast ratios ≥ 4.5:1
- **Keyboard Navigation:** Full tab support and focus indicators
- **Screen Reader Support:** Semantic HTML with ARIA labels
- **Reduced Motion:** Respects prefers-reduced-motion media query
- **High Contrast Mode:** Enhanced readability in forced colors

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- VS Code with Live Server extension (optional)

### Installation
1. Clone or download the project
2. Open the project folder in VS Code
3. Open `index.html` with Live Server (right-click → "Open with Live Server")
4. Access the site at `http://localhost:5500`

### Without Live Server
Simply open `index.html` directly in your browser. All features work without a build process!

## 📁 Project Structure

```
NoriNomu/
├── index.html              # HTML5 boilerplate with semantic structure
├── css/
│   └── styles.css          # Complete design system (900+ lines)
├── js/
│   └── app.js              # Application logic with cart management
├── .vscode/
│   └── settings.json       # Prettier & Live Server configuration
├── .github/
│   └── copilot-instructions.md
├── .gitignore              # Git exclusions
└── README.md               # This file
```

## 🎯 Menu Categories

1. **🍣 Sushi** - California Roll, Spicy Tuna, Philadelphia, Dragon Roll
2. **🐟 Sashimi** - Salmon, Tuna, Mixed Platters, Yellowtail
3. **🍜 Ramen** - Tonkotsu, Miso, Shoyu, Spicy Miso
4. **🍲 Udon** - Kake, Tempura, Curry, Cold Udon
5. **🍤 Tempura** - Shrimp, Vegetables, Mixed, Soft Shell Crab
6. **🍚 Donburi** - Katsudon, Gyudon, Oyakodon, Unagi
7. **🍗 Yakitori** - Chicken, Beef, Vegetable, Scallop
8. **🥢 Appetizers** - Edamame, Gyoza, Mozzarella Sticks, Seaweed Salad

## 💡 JavaScript Features

### Performance Optimization
```javascript
// Debounced search (reduces API calls)
const debouncedSearch = debounce(searchDishes, 300);

// Intersection Observer (lazy rendering)
const observer = new IntersectionObserver((entries) => {...}, options);
```

### State Management
- **Cart State:** Persisted to localStorage
- **Location State:** User preference saved locally
- **Search State:** Real-time filtering without page reload

### Key Functions
- `addToCart()` - Cart management with validation
- `searchDishes()` - Real-time search with filtering
- `renderCategory()` - Dynamic menu rendering
- `showNotification()` - User feedback system

## 🎓 UX Design Principles

### 1. **Usability First**
- Clear call-to-action buttons (Explore Now, Add to Cart)
- Intuitive category navigation above the fold
- Location selection as first step

### 2. **Accessibility**
- WCAG AA color contrast compliance
- Keyboard navigation for all interactive elements
- Screen reader optimized with ARIA labels
- Focus indicators for keyboard users

### 3. **Performance**
- No external dependencies (vanilla JavaScript)
- Debounced search to reduce re-renders
- Intersection Observer for efficient animations
- LocalStorage for instant cart retrieval

### 4. **Mobile-First Approach**
- Responsive grid (auto-fill with minmax)
- Touch-friendly button sizes (44px minimum)
- Hamburger navigation for small screens
- Optimized touch targets

### 5. **Visual Hierarchy**
- Primary Red for important actions
- Gold accents for premium experience
- Sage Green for natural, fresh feel
- Clear typography scaling

## 🔧 Configuration

### Live Server Settings (.vscode/settings.json)
```json
{
    "liveServer.settings.port": 5500,
    "liveServer.settings.CustomBrowser": "chrome"
}
```

### Browser LocalStorage Usage
- **norinomuCart** - Persisted shopping cart
- **norinomuLocation** - Selected delivery area

## 📊 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome/Edge | ✅ Full | Latest versions recommended |
| Firefox | ✅ Full | Latest versions recommended |
| Safari | ✅ Full | Latest versions recommended |
| IE 11 | ❌ Not supported | CSS Grid, ES6 features used |

## 🚀 Future Roadmap

### Phase 2 Features
- [ ] Backend API integration
- [ ] User authentication system
- [ ] Order tracking
- [ ] Payment gateway integration
- [ ] Restaurant ratings & reviews
- [ ] Favorite items bookmarking
- [ ] Coupon/discount system

### Phase 3 Features
- [ ] PWA installation capability
- [ ] Push notifications
- [ ] Real-time order updates
- [ ] Admin dashboard
- [ ] Analytics integration
- [ ] Multi-language support

## 🤝 Contributing

This is a demonstration project. For contributions or suggestions:
1. Review the design system in `css/styles.css`
2. Follow accessibility guidelines in WCAG AA
3. Maintain the mobile-first responsive approach
4. Test across multiple browsers

## 📝 License

This project is open source for educational and demonstration purposes.

## 🙏 Acknowledgments

- Design inspired by authentic Japanese aesthetics
- Accessibility guidelines from WCAG 2.1
- Performance best practices from Web Vitals

---

**Built with ❤️ for Japanese food enthusiasts**

For support or questions, reach out to hello@norinomu.com
