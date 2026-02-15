# MilkShop - Premium Dairy & Food Website Template

**Version:** 1.0.0
**Created:** February 2026
**Author:** Antigravity

---

## Table of Contents
1. [Introduction](#introduction)
2. [Folder Structure](#folder-structure)
3. [Configuration](#configuration)
   - [WhatsApp Integration](#whatsapp-integration)
   - [Product Management](#product-management)
   - [Customizing Colors](#customizing-colors)
4. [Features](#features)
5. [Credits](#credits)

---

## Introduction
MilkShop is a high-quality, fully responsive static website template designed for milk shops, cafes, bakeries, and small food businesses. It features a modern design, smooth animations, and a fully functional JavaScript-based shopping cart that integrates directly with WhatsApp for orders.

## Folder Structure
```
MilkShopTemplate/
├── index.html          # Main homepage file
├── css/
│   └── style.css       # Main stylesheet (includes all variables and responsive styles)
├── js/
│   └── main.js         # Core logic (Products, Cart, WhatsApp generation, Animations)
├── images/             # Folder for all image assets
└── README.md           # This documentation
```

## Configuration

### WhatsApp Integration
To receive orders on your WhatsApp number, open `js/main.js` and find the following line at the top:

```javascript
const whatsappNumber = "923001234567"; // Replace with your number (Country Code + Number)
```

### Product Management
You can easily manage your inventory in `js/main.js`. Locate the `products` array and add/edit items:

```javascript
{
    id: 1,
    name: "Product Name",
    description: "Short description...",
    price: 250,      // Price in your currency
    unit: "Kg",      // Unit (Litre, Pack, Glass, etc.)
    image: "URL or local path"
}
```

### Customizing Colors
Open `css/style.css` and simply change the CSS variables at the top to match your brand:

```css
:root {
    --color-primary: #00b4d8;  /* Main Theme Color */
    --color-accent: #ffb703;   /* Button/Highlight Color */
}
```

## Technical Requirements
To use and customize this template effectively, you will need:

1.  **Text Editor**: Visual Studio Code, Sublime Text, or any code editor.
2.  **Web Browser**: Latest version of Chrome, Firefox, Safari, or Edge (for CSS Grid & ES6 support).
3.  **Internet Connection**: Required to load external resources (FontAwesome, Google Fonts, AOS Library, Unsplash/Pexels Images).
4.  **Basic Knowledge**: Familiarity with HTML5, CSS3, and basic JavaScript is recommended for customization.

## Features
- **🛒 Dynamic Shopping Cart**: Add multiple items, adjust quantities, and calculate totals.
- **📱 WhatsApp Checkout**: Auto-generates a professional order summary message.
- **🔍 Instant Search**: Filter products in real-time.
- **✨ Premium UI**: Parallax scrolling, Glassmorphism effects, and AOS animations.
- **⚡ Fast Loading**: Optimized code with a custom SVG preloader.

## Credits
- **Images**: [Pexels](https://www.pexels.com) & [Unsplash](https://unsplash.com) (Used for demo purposes).
- **Icons**: [Font Awesome](https://fontawesome.com).
- **Fonts**: [Google Fonts](https://fonts.google.com) (Poppins & Open Sans).
- **Animations**: [AOS](https://michalsnik.github.io/aos/).

---
*Thank you for choosing MilkShop Template!*
