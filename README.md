# Sweet Haven Shop 🧁

A modern, fully-featured pastry shop e-commerce website with bilingual support (English/Arabic) and dark mode.

## Features

- **Bilingual Support**: Full English and Arabic translations with RTL support
- **Dark Mode**: Toggle between light and dark themes with smooth transitions
- **Product Catalog**: Browse 16 artisan pastries with filtering and sorting
- **Shopping Cart**: Add items, adjust quantities, and place orders
- **Order Types**: Choose between delivery and pickup options
- **Responsive Design**: Beautiful UI that works on all devices
- **Custom Illustrations**: All product images are custom-designed SVG illustrations

## Tech Stack

- **Frontend**: React 18 with Vite 5
- **Styling**: Tailwind CSS v4 with custom pastry theme
- **State Management**: Zustand for cart, theme, and language state
- **Routing**: React Router v6
- **Internationalization**: i18next with react-i18next
- **Icons**: Lucide React icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd Sweet-Haven-Shop

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── assets/images/       # Custom SVG product images
├── components/          # Reusable React components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── OrderTypeSelector.jsx
├── data/               # Static product data
│   └── products.js
├── i18n/               # Translation files
│   ├── en.json
│   ├── ar.json
│   └── i18n.js
├── pages/              # Page components
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── ProductDetailsPage.jsx
│   ├── CartPage.jsx
│   ├── AboutPage.jsx
│   └── ContactPage.jsx
├── store/              # Zustand state stores
│   ├── cartStore.js
│   ├── themeStore.js
│   └── langStore.js
├── App.jsx             # Main app component with routing
└── main.jsx            # Entry point
```

## Features Details

### Bilingual Support
- Toggle between English and Arabic
- Automatic RTL (right-to-left) layout for Arabic
- All UI text fully translated

### Dark Mode
- System-aware dark mode detection
- Manual toggle in navbar
- Persists user preference in localStorage

### Shopping Cart
- Add/remove items
- Quantity adjustment
- Order type selection (delivery/pickup)
- Delivery fee calculation
- Subtotal and total calculation

## Customization

### Colors
The pastry theme uses custom colors defined in `src/index.css`:
- Cream (#fef7ed, #f0e0d0)
- Pink (#f472b6, #ec4899)
- Brown (#8b5e3c, #d4a664)

### Products
Edit `src/data/products.js` to add or modify products.

### Translations
Add new translations in `src/i18n/en.json` and `src/i18n/ar.json`.

## License

MIT
