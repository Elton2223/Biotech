# GlobalHealth Bio Tech Website

A modern, responsive website for GlobalHealth Bio Tech - a plant-based wellness company specializing in ointments, gels, and skincare products.

## Features

### Public Website
- **Home Page**: Hero section, featured products, company benefits, and coming soon products
- **About Page**: Company mission, vision, story, values, and team information
- **Products Page**: Product catalog with filtering by category and status
- **Product Detail Page**: Detailed product information, ingredients, benefits, and usage instructions
- **Contact Page**: Contact form, business information, and FAQ section

### Admin Panel
- **Authentication**: Secure admin login system
- **Dashboard**: Overview of products, orders, and business metrics
- **Product Management**: Add, edit, delete, and manage product catalog
- **Order Management**: Track and manage customer orders

## Technology Stack

- **Frontend**: Vue.js 3 with Composition API
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **Styling**: Tailwind CSS with custom theme colors
- **Build Tool**: Vite
- **Icons**: Heroicons (SVG)

## Theme Colors

The website uses a custom color palette inspired by natural, plant-based wellness:

- **Bio Green**: Primary brand color for buttons, links, and highlights
- **Bio Brown**: Earthy tones for secondary elements
- **Bio Orange**: Accent color for call-to-action elements
- **Bio Blue**: Trust and reliability elements

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd globalhealth-biotech
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the website

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable Vue components
├── layouts/            # Layout components (Public, Admin)
├── router/             # Vue Router configuration
├── stores/             # Pinia stores for state management
├── views/              # Page components
│   ├── admin/          # Admin panel pages
│   └── public/         # Public website pages
├── App.vue             # Root component
├── main.js             # Application entry point
└── style.css           # Global styles and Tailwind imports
```

## Admin Access

To access the admin panel:

1. Navigate to `/admin/login`
2. Use the demo credentials:
   - **Email**: admin@globalhealth.com
   - **Password**: admin123

## Key Features

### Product Management
- Add new products with detailed information
- Edit existing products
- Manage product categories (Ointments, Gels, Body Care)
- Set product status (Available, Coming Soon, Out of Stock)
- Mark products as featured

### Order Management
- View all customer orders
- Update order status
- Track order details and customer information
- Filter orders by status and date

### Responsive Design
- Mobile-first approach
- Optimized for all device sizes
- Touch-friendly interface

### SEO Optimized
- Semantic HTML structure
- Meta tags and descriptions
- Fast loading times

## Customization

### Adding New Products
1. Log in to the admin panel
2. Navigate to "Products" section
3. Click "Add Product"
4. Fill in product details including:
   - Name and description
   - Category and price
   - Ingredients and benefits
   - Product status

### Modifying Theme Colors
Edit the `tailwind.config.js` file to customize the color palette:

```javascript
colors: {
  'bio-green': {
    // Customize green shades
  },
  'bio-brown': {
    // Customize brown shades
  },
  // ... other colors
}
```

### Adding New Pages
1. Create a new Vue component in the appropriate directory
2. Add the route to `src/router/index.js`
3. Update navigation menus if needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact:
- Email: info@globalhealthbiotech.com
- Phone: +1 (555) 123-4567

---

**GlobalHealth Bio Tech** - Plant-based wellness solutions for a healthier tomorrow.
