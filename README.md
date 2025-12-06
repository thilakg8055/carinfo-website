# CarPortal - Vite + React Car Shopping Platform

A modern, fully-featured car portal for the Indian market built with **Vite**, **React** (JSX), and **plain CSS**. Browse cars, compare models, calculate EMI, and manage inventory through an admin panel.

## 📋 Features

✅ **Car Browsing** - Browse 50+ Indian car models from top brands  
✅ **Advanced Search** - Filter by brand, price, fuel type, transmission, body type  
✅ **Model Comparison** - Compare up to 3 cars side-by-side  
✅ **EMI Calculator** - Client-side loan EMI calculation with flexible terms  
✅ **Responsive Design** - Mobile-first design for all devices  
✅ **Admin Panel** - Add/edit car listings with basic auth  
✅ **Image Carousel** - View multiple images per model  
✅ **SEO Ready** - Meta tags and structured markup  
✅ **Error Handling** - Graceful error states and loading indicators  

## 🚀 Quick Start

### Prerequisites
- **Node.js** >= 16
- **npm** or **yarn**

### Installation

1. **Extract the ZIP** and navigate to the project:
\`\`\`bash
cd car-portal-vite-react
npm install
\`\`\`

2. **Start the development server**:
\`\`\`bash
npm run dev
\`\`\`

The app will open at `http://localhost:3000`

### Available Scripts

\`\`\`bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
npm run test      # Run tests with Vitest
npm run seed      # Seed initial data (if using backend)
\`\`\`

## 📂 Project Structure

\`\`\`
car-portal-vite-react/
├── src/
│   ├── components/           # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ModelCard.jsx
│   │   ├── ImageCarousel.jsx
│   │   ├── EMICalculator.jsx
│   │   └── SearchFilters.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── BrandPage.jsx
│   │   ├── ModelPage.jsx
│   │   ├── SearchResults.jsx
│   │   ├── Compare.jsx
│   │   ├── Admin.jsx
│   │   └── NotFound.jsx
│   ├── services/            # API & data services
│   │   ├── dataService.js   # Client-side data management
│   │   └── prices.js        # On-road pricing service
│   ├── utils/              # Utility functions
│   │   └── emiCalculator.js
│   ├── data/               # JSON data files
│   │   └── cars.json       # 50+ car models dataset
│   ├── styles/             # CSS files
│   ├── __tests__/          # Test files
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   ├── images/            # Car images
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   ├── seed.js           # Data seeding script
│   └── generate-sitemap.js
├── vite.config.js
├── vitest.config.js
├── .eslintrc.json
├── package.json
└── README.md
\`\`\`

## 🎨 Styling Options

The project supports **two CSS approaches**:

### Option 1: Plain CSS (Default - Active)
- Uses CSS variables for theming
- Fully custom, zero dependencies
- Edit `src/App.css` and component-level CSS files

### Option 2: Tailwind CSS (Optional)
To switch to Tailwind, uncomment the import in `src/index.css`:
\`\`\`css
@tailwind base;
@tailwind components;
@tailwind utilities;
\`\`\`

Ensure `tailwind.config.js` exists (included in project).

## 🔐 Admin Panel

Access the admin panel at `/admin`

**Demo Credentials:**
- Password: `admin123`

### Features:
- Add new car listings
- Edit existing listings
- View all models
- Simple form-based interface

**To extend with real backend:**
1. Update `src/services/dataService.js` to call your API
2. Replace `dataStore` with API endpoints
3. Add authentication service

## 💰 EMI Calculator

The EMI calculator is fully functional with the formula:
\`\`\`javascript
EMI = (P * r * (1+r)^n) / ((1+r)^n - 1)
\`\`\`

Where:
- **P** = Loan amount
- **r** = Monthly interest rate
- **n** = Loan tenure in months

### Usage:
Import the utility:
\`\`\`javascript
import { calculateEMI } from './utils/emiCalculator'
const monthlyEMI = calculateEMI(1000000, 9.5, 60)
\`\`\`

## 🌍 On-Road Pricing

The app includes a placeholder for on-road pricing. Current implementation uses static data.

### To integrate a real API:

1. **Update `src/services/prices.js`**:
\`\`\`javascript
export async function fetchOnRoadPrice(modelId, state) {
  // Call your pricing API
  const response = await fetch(`/api/prices/${modelId}?state=${state}`)
  return response.json()
}
\`\`\`

2. **Example on-road price calculation**:
\`\`\`javascript
onRoadPrice = exShowroomPrice + (taxes + registration + insurance)
\`\`\`

Sample state-wise data file: `onroad-prices-sample.json`

## 🔍 Search & Filters

- **Debounced search** for better performance
- **Multiple filter options**: brand, price range, fuel type, transmission, body type
- **Real-time filtering** with instant results

## 📊 Data Structure

Each car model includes:
\`\`\`json
{
  "id": "unique-id",
  "brand": "Maruti",
  "model": "Swift",
  "variant": "LXi",
  "body_type": "Hatchback",
  "fuel_type": "Petrol",
  "transmission": "Manual",
  "ex_showroom_price": 530000,
  "on_road_price": 612000,
  "state": "Maharashtra",
  "city": "Mumbai",
  "mileage": 23.2,
  "power": 83,
  "seating": 5,
  "year": 2024,
  "features": ["Power Windows", "Central Locking", "Driver Airbag"],
  "images": ["swift-1.jpg", "swift-2.jpg"],
  "variants": [
    { "name": "LXi", "ex_showroom_price": 530000 },
    { "name": "VXi", "ex_showroom_price": 610000 }
  ]
}
\`\`\`

## 🧪 Testing

Run tests with Vitest:
\`\`\`bash
npm run test
\`\`\`

Includes tests for:
- EMI calculator formula validation
- Component rendering
- Filter functionality

## 🚢 Deployment

### Deploy to Vercel
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Deploy to Netlify
\`\`\`bash
npm run build
# Deploy the 'dist' folder
\`\`\`

Included config files:
- `vercel.json` - Vercel deployment config
- `netlify.toml` - Netlify deployment config

### Environment Variables
No env vars required for demo mode. For production:
- `VITE_API_BASE_URL` - Backend API URL
- `VITE_PRICING_API_KEY` - Third-party pricing API key

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Tablet optimization
- ✅ Desktop layouts
- ✅ Touch-friendly controls

## ♿ Accessibility

- Semantic HTML (`<main>`, `<header>`, `<footer>`)
- ARIA labels and roles
- Alt text on all images
- Keyboard navigation support
- High contrast colors

## 🔄 Extending the Project

### Add a New Feature:
1. Create component in `src/components/`
2. Add page route in `src/App.jsx`
3. Update `src/services/dataService.js` if needed
4. Style with CSS

### Connect to Real Backend:
1. Update API service files in `src/services/`
2. Replace mock data with API calls
3. Add error handling
4. Update environment variables

### Add More Car Data:
1. Edit `src/data/cars.json`
2. Follow the existing schema
3. Update seed script if using a backend

## 📚 Documentation

- **API Contract** - See `docs/API_CONTRACT.md`
- **Data Schema** - See `docs/DATA_SCHEMA.md`
- **Deployment Guide** - See `docs/DEPLOYMENT.md`

## 🐛 Troubleshooting

### Port 3000 already in use?
\`\`\`bash
npm run dev -- --port 3001
\`\`\`

### Build fails?
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

### Images not loading?
Ensure image files are in `/public/images/` and filenames match `cars.json`

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

- Built with **Vite** for fast development
- **React Hooks** for state management
- **React Router** for navigation
- **ESLint** for code quality
- **Vitest** for unit testing

## 🎯 Future Enhancements

- [ ] User authentication & profiles
- [ ] Wishlist feature
- [ ] Test drive booking
- [ ] Finance/loan integration
- [ ] Insurance calculator
- [ ] User reviews & ratings
- [ ] Real-time price updates
- [ ] Mobile app (React Native)

---

**Questions?** Check the docs folder or review the inline code comments.

**Ready to deploy?** Run `npm run build` and follow deployment guides.

Happy coding! 🚗
