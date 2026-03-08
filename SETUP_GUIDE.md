# BVSN Website - Setup & Integration Guide

## Phase 1: Website Implementation ✅ COMPLETED

The website project has been successfully created at:
```
/Users/vinaygupta/AndroidStudioProjects/kbsem-website
```

### What's Been Created:

1. **Project Structure**
   - Next.js 14 app with App Router
   - TypeScript configuration
   - Tailwind CSS styling
   - Framer Motion animations

2. **Pages**
   - Home (`/`) - Hero, About, Gallery, Statistics, Contact
   - About (`/about`) - Detailed organization info
   - Vision (`/vision`) - Mission, vision, values
   - Thoughts (`/thoughts`) - Community thoughts
   - Gallery (`/gallery`) - Media gallery
   - Contact (`/contact`) - Contact form

3. **Components**
   - Responsive Navbar with mobile menu
   - Footer with links and info
   - Hero section with CTA buttons
   - About cards (4 sections)
   - Gallery with hover effects
   - Statistics cards
   - Contact form

4. **API Integration**
   - Axios client with interceptors
   - Services for: Contact, Profiles, Activities, Media
   - Environment configuration
   - Token-based authentication ready

## Phase 2: Initial Setup

Before running the website, follow these steps:

### Step 1: Install Dependencies

```bash
cd /Users/vinaygupta/AndroidStudioProjects/kbsem-website
npm install
```

### Step 2: Configure Environment

```bash
cp .env.example .env.local
```

Update `.env.local` with your API configuration:
```env
NEXT_PUBLIC_API_BASE_URL=https://api.dev.kanyakubjbrahmansamaj.com/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Step 3: Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Phase 3: Integration with SocialAppV1

The website is already configured to connect with the same API endpoints used by the Android app.

### How It Works:

1. **Shared API Base URL**
   ```
   https://api.dev.kanyakubjbrahmansamaj.com/api
   ```

2. **Both platforms use:**
   - Same authentication endpoints
   - Same profile/activity endpoints
   - Same contact submission system

3. **Authentication Flow**
   - Website: Uses localStorage for tokens
   - Mobile App: Uses SharedPreferences for tokens
   - Both can switch between platforms seamlessly

### API Endpoints Used:

```typescript
// Authentication
POST /auth/send-otp           // Send OTP
POST /auth/verify-otp         // Verify and login
POST /auth/logout             // Logout

// Profiles
GET /profiles                 // List profiles
GET /profiles/{userId}        // Get specific profile
PUT /user/profile             // Update profile

// Activities
GET /activities               // List activities
GET /activities/{id}          // Get activity details
POST /activities/{id}/join    // Join activity

// Contact & Support
POST /contact                 // Submit contact form
GET /notifications            // Get notifications

// Media
GET /media                    // Get media/gallery
POST /upload/image            // Upload images
```

## Phase 4: Backend API Development (Next Step)

After the website is running, we'll create the backend API that serves both platforms.

### Backend Stack (Recommended):
- **Framework:** Node.js + Express OR Python + Django
- **Database:** MongoDB or PostgreSQL
- **Authentication:** JWT tokens
- **Hosting:** Heroku, Railway, or AWS

### Key Features to Implement:
1. User authentication (OTP-based)
2. Profile management
3. Activity/Event management
4. Gallery/Media management
5. Contact form handling
6. Notifications system
7. Admin dashboard

## Project Statistics

| Metric | Count |
|--------|-------|
| Pages | 6 |
| Components | 10 |
| API Services | 4 |
| Lines of Code | ~2000+ |
| Time to Build | Phase 1: Completed |

## File Structure Overview

```
kbsem-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (home)
│   │   ├── about/page.tsx
│   │   ├── vision/page.tsx
│   │   ├── thoughts/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── contact/page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── home/
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── CTA.tsx
│   │       ├── Gallery.tsx
│   │       ├── Statistics.tsx
│   │       └── Contact.tsx
│   └── lib/
│       ├── api.ts
│       └── services.ts
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── postcss.config.js
├── .env.example
├── .gitignore
├── README.md
└── SETUP_GUIDE.md (this file)
```

## Next Steps

1. **Run the website locally** - Follow Phase 2 steps
2. **Test all pages** - Visit each route
3. **Test API integration** - Contact form submission
4. **Build backend API** - See Phase 4
5. **Deploy website** - To Vercel or Netlify
6. **Connect with Android app** - Share same API

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Run type checking
npx tsc --noEmit
```

## Important Notes

1. **API Keys:** Add any required API keys to `.env.local`
2. **Images:** Add logo and images to `public/assets/`
3. **Styling:** Customize Tailwind config in `tailwind.config.ts`
4. **Fonts:** Google Fonts are loaded in layout.tsx
5. **Mobile:** Website is fully responsive and mobile-friendly

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check TypeScript
npx tsc --noEmit

# Clean and rebuild
rm -rf .next
npm run build
```

## Contact & Support

For issues or questions:
- 📧 Email: vaishyasamaj4u@gmail.com
- 📞 Phone: (+91) 9028477013

---

**Status:** ✅ Phase 1 Complete - Website project created and ready for deployment
**Next:** Phase 2 (Setup) → Phase 3 (Integration) → Phase 4 (Backend API)

