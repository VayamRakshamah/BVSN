# भारतीय वैश्य समाज नागपुर Website

A modern, responsive website built with Next.js 14, TypeScript, and Tailwind CSS for the भारतीय वैश्य समाज नागपुर organization.

## Features

- ✅ Responsive design (mobile-first)
- ✅ Hindi & English language support
- ✅ Smooth animations with Framer Motion
- ✅ Contact form with validation
- ✅ API integration with backend
- ✅ SEO optimized
- ✅ Fast performance
- ✅ Modern UI/UX

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **i18n:** next-i18next
- **Hosting:** Vercel (recommended)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About page
│   ├── vision/page.tsx     # Vision & History page
│   ├── thoughts/page.tsx   # Thoughts page
│   ├── gallery/page.tsx    # Gallery page
│   ├── contact/page.tsx    # Contact page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer
│   └── home/
│       ├── Hero.tsx        # Hero section
│       ├── About.tsx       # About section
│       ├── CTA.tsx         # Call-to-action
│       ├── Gallery.tsx     # Gallery section
│       ├── Statistics.tsx  # Stats cards
│       └── Contact.tsx     # Contact form
├── lib/
│   ├── api.ts              # API client
│   └── services.ts         # API services
└── public/
    └── assets/             # Images and static files
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Update API_BASE_URL in .env.local
NEXT_PUBLIC_API_BASE_URL=https://api.dev.kanyakubjbrahmansamaj.com/api
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_BASE_URL=https://api.dev.kanyakubjbrahmansamaj.com/api
```

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home page with hero, about, gallery |
| `/about` | About organization |
| `/vision` | Vision, mission, and values |
| `/thoughts` | Community thoughts |
| `/gallery` | Media gallery |
| `/contact` | Contact form |

## API Endpoints

The website integrates with the following backend endpoints:

- `POST /auth/send-otp` - Send OTP
- `POST /auth/verify-otp` - Verify OTP
- `GET /profiles` - Get profiles list
- `GET /activities` - Get activities list
- `POST /contact` - Submit contact form
- `GET /media` - Get media/gallery

## Styling

The website uses Tailwind CSS with a blue color scheme:

- Primary: `#2563eb` (blue-600)
- Secondary: `#1e40af` (blue-700)
- Accent colors: Yellow, Green, Pink, Cyan

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel

vercel login
vercel deploy
```

### Deploy to Netlify

```bash
npm install -g netlify-cli

netlify deploy
```

## API Integration

The website is fully integrated with the SocialAppV1 Android app backend API. Both platforms share the same API endpoints:

```
API Base URL: https://api.dev.kanyakubjbrahmansamaj.com/api
```

### Contact Form Integration

When a user submits the contact form, it sends data to:
```
POST /api/contact
```

## Mobile App Integration

This website works seamlessly with the SocialAppV1 Android app:

- **Download App Button** - Links to mobile app stores
- **Shared API** - Both web and mobile use the same backend
- **Same User Accounts** - Users can use the app or website with same credentials

## Future Enhancements

- [ ] Dark mode
- [ ] Blog/News section
- [ ] Event calendar
- [ ] Member directory
- [ ] Admin dashboard
- [ ] Push notifications
- [ ] Advanced search

## Contributing

Guidelines for contributing to the project.

## License

© 2024 भारतीय वैश्य समाज नागपुर. All rights reserved.

## Support

For support, contact:
- 📧 Email: vaishyasamaj4u@gmail.com
- 📞 Phone: (+91) 9028477013
- 📍 Address: गांधी नगर नागपुर

