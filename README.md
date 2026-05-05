# TrendBrewers React Application

A modern React application converted from PHP, featuring responsive design, dynamic content fetching, and efficient state management.

## 📋 Project Overview

**Objective:** Convert the PHP-based TrendBrewers website to a modern React application with enhanced performance and developer experience.

**Reference:** Original PHP version located at `trendbrewers.com` folder

---

## 🛠️ Technologies & Concepts Used

### **Core Framework**
- **React 18** - UI library with hooks-based architecture
- **Vite** - Fast development server and build tool
- **JavaScript ES6+** - Modern JavaScript features

### **Styling & Design**
- **Tailwind CSS v4.2.4** - Utility-first CSS framework
- **CSS Modules** - Scoped component styling
- **Responsive Design** - Mobile-first approach with breakpoints
- **Kanit Font** - Primary typography from Google Fonts

### **State Management**
- **Redux Toolkit** - Modern Redux for state management
- **RTK Query** - Data fetching and caching solution
- **React Hooks** - Local state management (`useState`, `useEffect`)

### **Routing & Navigation**
- **React Router DOM** - Client-side routing
- **Dynamic Routes** - Category-based navigation (`/category/:slug`)
- **Nested Routes** - Layout with `<Outlet />` pattern

### **API & Data Fetching**
- **RTK Query API Slices** - Organized API endpoints
- **JWT Authentication** - HMAC-SHA256 token generation
- **Axios** - HTTP client for API requests
- **CORS Proxy** - Vite proxy configuration for development

### **Development Tools**
- **React DevTools** - Component debugging
- **ESLint** - Code quality and linting
- **CSS Architecture** - Component-scoped styling

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── store.js              # Redux store configuration
│   └── hooks.js              # Custom Redux hooks
├── components/
│   ├── home/
│   │   ├── Hero.jsx          # Hero section with carousel
│   │   ├── Hero.module.css   # Hero component styles
│   │   ├── LatestPosts.jsx   # Latest posts section
│   │   ├── LatestPosts.module.css # Latest posts styles
│   │   ├── Music.jsx         # Music section with featured/regular posts
│   │   ├── Music.module.css  # Music component styles
│   │   ├── Fashion.jsx       # Fashion section with 3-card grid
│   │   ├── Fashion.module.css # Fashion component styles
│   │   ├── Lifestyle.jsx     # Lifestyle section with 3-card grid
│   │   ├── Lifestyle.module.css # Lifestyle component styles
│   │   ├── Comicon.jsx       # Comicon section with 3-card grid
│   │   └── Comicon.module.css # Comicon component styles
│   ├── layout/
│   │   ├── Header.jsx        # Header with navigation
│   │   ├── Header.module.css # Header component styles
│   │   ├── Footer.jsx        # Footer with newsletter and social links
│   │   ├── Footer.module.css # Footer component styles
│   │   └── Layout.jsx        # Main layout wrapper
│   └── ui/
│       ├── CategorySkeleton.jsx # Category page skeleton loader
│       ├── CategorySkeleton.module.css # Skeleton styles
│       ├── CookieConsent.jsx # Cookie consent banner with preferences modal
│       └── CookieConsent.module.css # Cookie consent styles matching PHP version
├── features/
│   ├── article/
│   │   └── articleApi.js     # RTK Query API slice for single articles
│   ├── categories/
│   │   └── categoriesApi.js  # RTK Query API slice for categories
│   ├── home/
│   │   └── homeApi.js        # RTK Query API slice for home feed
│   └── search/
│       └── searchApi.js      # RTK Query API slice for search/posts
├── pages/
│   ├── HomePage.jsx          # Home page with Hero and LatestPosts
│   ├── CategoryPage.jsx      # Dynamic category pages
│   ├── CategoryPage.module.css # Category page styles
│   ├── ArticlePage.jsx       # Article detail page with full content
│   ├── ArticlePage.module.css # Article page styles
│   ├── SearchPage.jsx        # Search results page
│   ├── AboutPage.jsx         # About us page
│   ├── PrivacyPolicyPage.jsx # Privacy policy page
│   ├── TermsPage.jsx         # Terms and conditions page
│   ├── CookiePolicyPage.jsx  # Cookie policy page with legal compliance
│   ├── CookiePolicyPage.module.css # Cookie policy page styles
│   └── NotFoundPage.jsx      # 404 error page
├── services/
│   ├── api.js               # Legacy API service
│   └── jwtService.js        # JWT token generation
├── styles/
│   └── index.css            # Global styles
├── router.jsx               # React Router configuration
└── App.jsx                  # Main application component
```

---

## 🚀 Key Features Implemented

### **1. Responsive Header Component**
- **Logo Sizing:** 150px (mobile) → 271px (desktop)
- **Navigation Menu:** Dynamic categories from API
- **Fallback System:** Graceful degradation when API fails
- **Search Integration:** Search icon and routing
- **Underline Removal:** Clean link styling with CSS Modules

### **2. Hero Section Component**
- **Dynamic Content:** Featured post from API with real-time updates
- **Responsive Carousel:** Adaptive cards per viewport (1-3 cards)
- **Mobile Optimization:** Increased height for mobile devices only
- **Image Loading:** Responsive images based on viewport width
- **Date Formatting:** Custom font size override for dates
- **Read Story Removal:** Cleaned up CTA for better UX
- **CORS Fix:** Proper proxy configuration for API calls

### **3. Latest Posts Component**
- **Multi-Category Fetching:** Entertainment, Music, Comicon categories
- **Data Processing:** De-duplication and sorting by publication date
- **Responsive Layout:** Column mobile → Row desktop layout
- **Full Width Content:** 100% width for title and description on desktop
- **Error Handling:** Graceful JSON parsing with comma-separated fallbacks
- **CORS Resolution:** Fixed JWT authentication and proxy usage
- **Infinite Loop Fix:** Stable useEffect dependencies
- **Styling:** Complete underline removal and proper spacing
- **Performance:** Instant loading with localStorage caching

### **4. Music Section Component**
- **Featured Post Layout:** Large hero-style post with overlay text (600px desktop)
- **Regular Posts List:** 3 posts with border separators and hover effects
- **Responsive Design:** Stacked mobile → Side-by-side desktop (50/50 split)
- **Data Management:** RTK Query with instant caching and background updates
- **Tag Parsing:** Handles both JSON arrays and comma-separated strings
- **Array Safety:** Creates copies before sorting to avoid read-only errors
- **Empty States:** Fills remaining slots with placeholder content
- **Performance Optimized:** No loading states, instant display from cache

### **5. Fashion Section Component**
- **Grid Layout:** 1-2-3 column responsive grid with 16:9 images
- **Article Cards:** Image, meta info, and title with hover effects
- **No Zoom Effects:** Clean hover without image scaling
- **Data Management:** RTK Query with localStorage caching
- **Tag Parsing:** Robust JSON and comma-separated string handling
- **Responsive Design:** Mobile-first approach with breakpoints
- **Performance:** Instant loading with background updates

### **6. Lifestyle Section Component**
- **Grid Layout:** Identical structure to Fashion section
- **Article Cards:** Consistent styling with Fashion/Comicon
- **Data Management:** RTK Query with instant caching
- **Responsive Design:** 1-2-3 column grid layout
- **Performance:** No loading states, cached data display
- **Consistency:** Matches Fashion section exactly

### **7. Comicon Section Component**
- **Grid Layout:** Final section with 3-card responsive grid
- **Article Cards:** Same structure as Fashion/Lifestyle
- **Data Management:** RTK Query with localStorage caching
- **Performance:** Instant loading and background updates
- **Completion:** Final home page section completed

### **8. Footer Component**
- **Complete PHP Conversion:** Logo, links, newsletter, social media
- **Dynamic Categories:** RTK Query integration with 2-column layout
- **Newsletter Form:** Email validation, async submission, feedback
- **Social Links:** Facebook, Instagram, YouTube with hover effects
- **Responsive Design:** Mobile stacked → Desktop side-by-side
- **Accessibility:** Focus states, semantic HTML, keyboard navigation
- **Newsletter API:** POST to /api/subscribe.php with error handling

### **9. CookieConsent Component**
- **GDPR/CCPA Compliance:** Cookie consent banner with preferences modal
- **First-Load Display:** Shows banner after 300ms on first visit
- **Three Cookie Types:** Necessary (always on), Analytics (default on), Advertising (default off)
- **Toggle Switches:** Functional switches matching PHP version structure
- **LocalStorage Persistence:** Saves user preferences and timestamps
- **PHP-Styling Match:** 100% CSS matching with Helvetica Neue font family
- **Responsive Design:** Mobile-friendly banner and modal layouts
- **Accessibility:** ARIA labels, focus states, keyboard navigation
- **Link Integration:** Links to Cookie Policy page
- **Button Actions:** Accept all, Reject non-essential, Preferences modal

### **10. CookiePolicyPage Component**
- **Legal Compliance:** Complete cookie policy page with legal requirements
- **Structured Content:** 8 sections covering all cookie aspects
- **Responsive Design:** Mobile-first with proper typography hierarchy
- **Kanit Font:** Matches site typography for consistency
- **Card Layout:** White background with subtle shadow and border
- **SEO-Friendly:** Proper semantic HTML and meta structure
- **Navigation:** Integrated with main layout and routing system
- **Content Sections:** What are cookies, usage, choices, third-party cookies, duration, rights, changes, contact

### **11. ArticlePage Component**
- **Single Article Display:** Complete article with breadcrumb, title, content
- **Article API Integration:** Custom articleApi with JWT authentication
- **Content Rendering:** Full HTML content with proper styling
- **Share Functionality:** Facebook, Twitter, Instagram sharing buttons
- **Similar Posts:** 3 random posts from same category with shuffling
- **Article Tags:** Clickable tag pills linking to category pages
- **Skeleton Loader:** Complete loading skeleton for article page
- **Error Handling:** Article not found state with navigation
- **Scroll to Top:** Ensures articles start from top on navigation
- **Responsive Design:** Mobile-friendly article reading experience

### **12. Dynamic Category Navigation**
- **API Integration:** Real-time category fetching
- **Caching:** RTK Query automatic caching
- **Fallback Categories:** Hardcoded for initial load
- **Dynamic Updates:** Categories update based on API response

### **13. Modern Styling Approach**
- **CSS Modules:** Scoped, maintainable styles
- **Tailwind Utility Classes:** Rapid development
- **Responsive Breakpoints:** Mobile-first design
- **Font Consistency:** Kanit font family throughout
- **Hover Effects:** Smooth transitions and color changes
- **Link Styling:** Permanent underline removal with !important

### **14. Efficient Data Management**
- **RTK Query:** Automatic caching and background updates
- **JWT Authentication:** Secure API communication with HMAC-SHA256
- **Error Handling:** Graceful fallbacks and error states
- **Loading States:** User-friendly loading indicators
- **Local Caching:** Prevents fallback flash on refresh
- **API Slices:** Organized endpoints (homeApi, searchApi, categoriesApi, articleApi)

### **15. Routing System**
- **Client-side Routing:** SPA navigation
- **Dynamic Routes:** Category-based pages and article pages
- **Layout Pattern:** Consistent header/footer
- **SEO-friendly URLs:** Clean URL structure

---

## 🔧 Configuration Files

### **vite.config.js**
```javascript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://blogist.mediagist.net',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api/v2')
      }
    }
  }
})
```

### **tailwind.config.js**
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: []
}
```

---

## 🔄 Development Workflow

### **API Integration Flow**
1. **Component Request:** RTK Query hook called
2. **JWT Generation:** Token created with HMAC-SHA256
3. **API Call:** Proxy forwards to production API
4. **Response Handling:** Data cached and components updated
5. **Fallback System:** Graceful degradation on errors

### **Styling Architecture**
1. **Global Styles:** Tailwind base styles in `index.css`
2. **Component Styles:** CSS Modules for component-specific styles
3. **Utility Classes:** Tailwind for rapid styling
4. **Responsive Design:** Mobile-first breakpoint system

---

## 🎯 Best Practices Applied

### **Code Organization**
- **Feature-based Structure:** Organized by functionality
- **Component Co-location:** Styles with components
- **API Separation:** Dedicated API slices
- **Reusable Components:** Modular design patterns

### **Performance Optimization**
- **RTK Query Caching:** Automatic data caching
- **Lazy Loading:** Component-level code splitting
- **Image Optimization:** Responsive image handling
- **Bundle Optimization:** Vite build optimizations

### **Developer Experience**
- **Hot Module Replacement:** Instant development updates
- **Component Scoping:** CSS Modules prevent conflicts
- **Type Safety:** PropTypes and consistent data structures
- **Error Boundaries:** Graceful error handling

---

## 📝 Development Notes

### **Current Status**
- ✅ **Header Component:** Responsive design with dynamic categories and underline removal
- ✅ **Hero Section:** Dynamic carousel with mobile optimization and responsive images
- ✅ **LatestPosts Component:** Multi-category fetching with full-width layout
- ✅ **Music Section:** Featured post hero style + 3 regular posts list
- ✅ **Fashion Section:** 3-card responsive grid with clean hover effects
- ✅ **Lifestyle Section:** 3-card grid matching Fashion structure
- ✅ **Comicon Section:** Final 3-card grid completing home page
- ✅ **Footer Component:** Complete newsletter form, social links, dynamic categories
- ✅ **Layout Integration:** Header + Footer wrapper for all pages
- ✅ **CategoryPage:** Complete category browsing with sorting, pagination, and skeleton loading
- ✅ **ArticlePage:** Full article display with sharing, tags, similar posts, and skeleton loading
- ✅ **CookieConsent Component:** GDPR/CCPA compliant banner with functional toggles and preferences modal
- ✅ **CookiePolicyPage:** Complete legal compliance page with responsive design
- ✅ **Dynamic Category Navigation:** RTK Query with fallback system
- ✅ **RTK Query Integration:** homeApi, searchApi, categoriesApi, articleApi
- ✅ **Routing System:** Nested routes with Layout pattern, includes /cookie-policy route
- ✅ **CSS Modules Architecture:** Scoped, maintainable styles
- ✅ **JWT Authentication:** HMAC-SHA256 with proper headers
- ✅ **Proxy Configuration:** CORS resolution for API calls
- ✅ **Error Handling:** Graceful fallbacks and JSON parsing
- ✅ **Responsive Design:** Mobile-first approach throughout
- ✅ **Local Caching:** Instant loading with localStorage
- ✅ **Performance Optimization:** No loading states, background updates
- ✅ **Accessibility:** Focus states, semantic HTML, keyboard navigation

### **Recent Fixes & Improvements**
- 🔧 **CORS Resolution:** Fixed JWT generation in searchApi to match homeApi pattern
- 🔧 **Infinite Loop:** Stabilized useEffect dependencies in LatestPosts
- 🔧 **JSON Parsing:** Added comma-separated string fallback for postTagsJson
- 🔧 **Array Safety:** Created copies before sorting to avoid read-only errors
- 🔧 **Tag Handling:** Robust parsing for both JSON arrays and comma strings
- 🔧 **Footer Integration:** Added Footer to Layout component with proper import paths
- 🔧 **Link Visibility:** Fixed CSS cascade issues for footer links
- 🔧 **Typography:** Removed uppercase transform from footer links
- 🔧 **Styling:** Complete underline removal with !important declarations
- 🔧 **Performance:** Instant loading with localStorage caching for all components
- 🔧 **Newsletter Form:** Email validation and async submission
- 🔧 **Social Links:** Facebook, Instagram, YouTube integration
- 🔧 **Responsive Design:** Mobile stacked → Desktop layouts for all sections
- 🔧 **CookieConsent Implementation:** GDPR/CCPA compliant banner with functional toggles
- 🔧 **Toggle Structure Fix:** Fixed HTML structure to match PHP version (flat sibling layout)
- 🔧 **Button Styling Match:** Both Accept/Reject buttons use primary styling to match PHP
- 🔧 **Banner Layout Fix:** Restructured banner layout to match PHP (Accept/Reject direct children, Preferences in actionsRow)
- 🔧 **CSS 100% Match:** Updated font family to Helvetica Neue, added backdrop blur, focus states, scrollbar styling
- 🔧 **CookiePolicyPage Creation:** Complete legal compliance page with responsive design and proper routing
- 🔧 **Router Integration:** Added /cookie-policy route and CookiePolicyPage component
- 🔧 **LocalStorage Integration:** Cookie preferences persistence with timestamps and proper naming convention

### **Future Enhancements**
- 🔄 Convert remaining PHP components to React
- 📱 Additional responsive components and animations
- 🎨 Enhanced styling and micro-interactions
- 🔍 Advanced search functionality implementation
- 📊 Performance monitoring and optimization
- 🌐 SEO optimization and meta tags
- 📱 Progressive Web App (PWA) features
- 🧪 Unit testing and integration testing

---

## 🚀 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```

3. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 📚 Concepts Mastered

This project demonstrates proficiency in:
- Modern React development patterns
- Redux Toolkit and RTK Query
- Responsive web design
- API integration and authentication
- Component architecture
- Performance optimization
- Development tooling
- Best practices and code organization
