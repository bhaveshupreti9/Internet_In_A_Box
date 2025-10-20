# Internet-in-a-Box Frontend

React-based frontend for the Internet-in-a-Box offline knowledge system.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

## Project Structure

- `src/components/` - Reusable UI components (Navbar, Footer, Loader, PrivateRoute)
- `src/pages/` - Page components (Home, Explore, Saved, Contact, Login)
- `src/services/` - API service modules (api.js, authService.js, articleService.js)
- `src/context/` - React Context for authentication (AuthContext.jsx)
- `tailwind.config.js` - Tailwind CSS configuration with custom colors

## Features

- **Authentication**: JWT-based login/signup system
- **Article Management**: Browse, search, and filter articles by category
- **Saved Articles**: Bookmark articles for later reading (protected route)
- **External Data Integration**: Fetch latest news from NewsAPI
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Dark Mode**: Light/dark theme toggle
- **Analytics**: Page visit counter

## Color Scheme

- Primary: `#D6E6F2` - Light blue background
- Secondary: `#C8ABE6` - Purple accents
- Accent: `#6EB8E1` - Main brand color
- White: `#FFFFFF` - Text/borders

## Key Pages

- **Home**: Landing page with features and analytics
- **Explore**: Browse offline knowledge and latest news
- **Saved**: View bookmarked articles (requires login)
- **Contact**: Send feedback and inquiries
- **Login**: User authentication (register/login)