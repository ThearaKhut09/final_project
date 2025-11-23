# CuisineKH - Cambodian Food Discovery Website

A modern, responsive website for discovering Cambodian cuisine, restaurants, and food culture across different provinces of Cambodia.

## 🎨 Design

This project is based on the Figma design: [CuisineKH Design](https://www.figma.com/design/TMxJnzTx6532PaFl1B96CN/CuisineKH)

## 📁 Project Structure

```
final_project/
│
├── index.html              # Main HTML file
│
├── css/
│   └── style.css          # Custom styles and animations
│
├── js/
│   └── main.js            # JavaScript functionality
│
├── assets/
│   └── images/            # Image assets folder
│
└── README.md              # Project documentation
```

## 🚀 Features

### Header

- Fixed navigation bar with smooth scroll
- Responsive menu with dropdown for provinces
- Login button and cart icon
- Cambodian language support

### Hero Section

- Large background image with overlay
- Search bar for food discovery
- Call-to-action button

### Popular Dishes Section

- Grid layout showcasing popular Cambodian dishes
- Circular images with hover effects
- "View More" buttons for each dish

### Customer Reviews

- Card-based layout with dish images
- Star ratings (5-star system)
- Review counts

### Restaurant Listings

- Featured restaurants by province (Siem Reap, Kampot, Kep)
- Image gallery with favorite buttons
- Location information
- Detailed descriptions

### Recognition Section

- Partner/sponsor logos
- Testimonial quotes
- Dark green background with white text

### Cambodia Information

- Map or visual representation
- Province information
- Cultural context

### Footer

- Company logo and description
- Quick navigation links
- Contact information
- Newsletter subscription
- Social media links
- Sponsor section

## 🎨 Color Palette

```css
--primary-green: #104127    /* Buttons, headings */
--primary-red: #AD343E      /* Restaurant names, accents */
--light-red: #DD070C        /* Active links */
--soft-skin: #F8D3BD        /* Hero text */
--light-bg: #FBF2E8         /* Backgrounds */
--footer-bg: #283B3F        /* Footer background */
--cream-bg: rgba(243, 233, 221, 0.87) /* Header background */
--lightgray: #55504C        /* Text, placeholders */
```

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom styles with animations
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **JavaScript (Vanilla)** - Interactive functionality
- **Google Fonts** - Khmer fonts (Siemreap, Khmer OS Siemreap)

## 📱 Responsive Design

The website is fully responsive and works on:

- Desktop (1440px and above)
- Tablet (768px - 1439px)
- Mobile (320px - 767px)

## ⚡ Performance Features

- Lazy loading for images
- Smooth scroll animations
- Optimized assets
- Intersection Observer API for scroll animations
- LocalStorage for favorites

## 🎯 Key Functionality

### Search

- Real-time search for Cambodian dishes
- Search suggestions
- Filter by province

### Favorites

- Save favorite dishes
- LocalStorage persistence
- Heart icon toggle animation

### Newsletter

- Email validation
- Subscription management
- Success notifications

### Navigation

- Smooth scroll to sections
- Active link highlighting
- Dropdown menus

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Installation

1. Clone or download the project
2. No build process required!
3. Open `index.html` in your browser

```bash
# Navigate to project directory
cd final_project

# Open with a local server (recommended)
# Using Python:
python -m http.server 8000

# Using Node.js:
npx http-server

# Or simply open index.html in your browser
```

## 🔗 CDN Resources Used

- Tailwind CSS: `https://cdn.tailwindcss.com`
- Google Fonts: Siemreap, Khmer OS Siemreap

## 📝 Customization

### Colors

Edit the Tailwind config in `index.html` or CSS variables in `style.css`

### Content

Update text directly in `index.html`

### Images

Replace image URLs in `index.html` with your own assets

### Fonts

Modify font imports in the `<head>` section

## 🎨 Tailwind Configuration

The project uses a custom Tailwind configuration with extended colors and fonts:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        "primary-green": "#104127",
        "primary-red": "#AD343E",
        // ... more colors
      },
      fontFamily: {
        khmer: ["Siemreap", "Khmer OS Siemreap", "sans-serif"],
      },
    },
  },
};
```

## 🐛 Known Issues

- Images are loaded from Figma API (temporary URLs - valid for 7 days)
- For production, download and host images locally

## 📈 Future Enhancements

- [ ] Backend integration for search functionality
- [ ] User authentication system
- [ ] Restaurant booking system
- [ ] Multi-language support (English, Khmer)
- [ ] Progressive Web App (PWA) features
- [ ] Admin dashboard for content management
- [ ] Rating and review submission
- [ ] Map integration for restaurant locations
- [ ] Mobile app version

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational purposes.

## 👥 Credits

- Design: Figma Design Team
- Development: Your Team
- Images: Figma Asset API (temporary)
- Fonts: Google Fonts

## 📞 Contact

For questions or support, please contact:

- Email: info@cuisinekh.com
- Phone: +855 12 345 678

## 🙏 Acknowledgments

- Tailwind CSS team for the excellent framework
- Google Fonts for Khmer typography
- Figma for design tools and assets

---

**Note**: This is a static website. For full functionality (search, user accounts, etc.), you'll need to implement a backend system.

## 🔥 Quick Start Guide

1. **Open the project**

   ```bash
   cd final_project
   ```

2. **View in browser**

   - Double-click `index.html`, or
   - Use a local server (recommended)

3. **Customize**

   - Edit `index.html` for content
   - Edit `css/style.css` for styles
   - Edit `js/main.js` for functionality

4. **Deploy**
   - Upload to any web hosting service
   - Works with GitHub Pages, Netlify, Vercel, etc.

## 📚 Documentation

- All code is well-commented
- CSS classes follow Tailwind conventions
- JavaScript uses vanilla ES6+ syntax
- Accessibility considerations included

---

**Built with ❤️ for Cambodian Cuisine**
