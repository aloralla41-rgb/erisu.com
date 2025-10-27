# Erisu Service CMS

## Overview
Erisu Service CMS is a full-stack web application for a business services company. It features a modern, responsive website built with React, TypeScript, and Tailwind CSS on the frontend, with an Express.js backend and PostgreSQL database.

## Project Structure
- **client/**: React frontend application
  - `src/components/`: Reusable UI components (built with Radix UI)
  - `src/pages/`: Main page components (Home, About, Catalog, Contact)
  - `src/hooks/`: Custom React hooks
  - `src/lib/`: Utility functions and query client setup
- **server/**: Express.js backend
  - `index.ts`: Main server entry point
  - `routes.ts`: API route handlers
  - `db.ts`: Database connection setup
  - `vite.ts`: Vite middleware for development
  - `storage.ts`: Database query functions
- **shared/**: Shared TypeScript schemas and types
  - `schema.ts`: Drizzle ORM database schema definitions
- **attached_assets/**: Static assets and generated images

## Technology Stack
- **Frontend**: React 18, TypeScript, Vite, Wouter (routing)
- **UI Components**: Radix UI, Tailwind CSS, Framer Motion
- **Backend**: Express.js, TypeScript
- **Database**: PostgreSQL (Neon), Drizzle ORM
- **Authentication**: Passport.js with local strategy
- **Session Management**: express-session with PostgreSQL store

## Development
The application runs on port 5000 in development mode with:
- Hot Module Replacement (HMR) for instant updates
- Vite dev server integrated with Express
- TypeScript compilation via tsx

## Database
Uses PostgreSQL with Drizzle ORM for type-safe database operations.

To push schema changes:
```bash
npm run db:push
```

## Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Run production server
- `npm run check`: TypeScript type checking
- `npm run db:push`: Push database schema changes

## Environment Variables
- `DATABASE_URL`: PostgreSQL connection string (automatically set by Replit)
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `SMTP_HOST`: SMTP server hostname for sending emails
- `SMTP_PORT`: SMTP server port (typically 587)
- `SMTP_USER`: SMTP username/email
- `SMTP_PASS`: SMTP password or app password

## Recent Changes
- **2025-10-27**: Portfolio section implementation
  - Created Portfolio navigation section in header and footer
  - Portfolio main page with 2 active categories (temporarily removed E-Commerce and Business)
  - Portfolio categories: Portfolio Websites and Booking Sites
  - Replaced "Blog & News Sites" with "Booking Sites" category
  - Added erisu.eu as first portfolio example in Portfolio Websites section
  - Added TemplateReuser app to Booking Sites portfolio section
  - Portfolio example cards display:
    - Website name and clickable external link
    - Description (fully bilingual)
    - Key features list (dynamically parsed from comma-separated string)
    - Technologies used (React, TypeScript, Tailwind CSS, Express.js, PostgreSQL)
  - All portfolio content fully bilingual with natural translations
  - Routes: /portfolio, /portfolio/personal, /portfolio/booking
  - E-Commerce and Business categories hidden until examples are available
  - Portfolio Examples:
    - erisu.eu (Portfolio Websites) - Business services platform
    - templatereuser.app (Booking Sites) - Comprehensive service business booking template with multi-step booking system, portfolio showcase, customer/admin dashboards, and complete design system

- **2025-10-24**: Bilingual language support (Estonian/English)
  - Implemented LanguageContext with React Context API for global language state
  - Created comprehensive translation files with natural Estonian translations
  - Added language toggle button in header (EST/ENG)
  - Translated all user-facing content across entire website:
    - Header navigation and footer links
    - Hero section and call-to-action buttons
    - Services section descriptions
    - Catalog page with pricing tiers
    - Complete contact form (labels, placeholders, validation, toasts)
    - Contact information panel and response time banner
    - About page with company introduction and "Why Choose Us" section
  - Used contextual translations rather than literal word-for-word translations
  - About page now fully translated with company story and values
  - Privacy Policy and Terms of Service remain in English (legal content)

- **2025-10-23**: Initial project setup and email functionality
  - Configured Vite to allow all hosts for Replit proxy
  - Set up PostgreSQL database and pushed initial schema
  - Configured workflow for automatic server startup
  - Verified frontend is rendering correctly with all components
  - Fixed nested anchor tag warnings in Header and Footer components
  - Added smooth page transitions using Framer Motion
  - Connected "Get Started" button to navigate to Contact page
  - Connected "Learn More" button to navigate to About page
  - Simplified contact form with static labels (removed floating labels)
  - Added expandable Optional Information section with smooth transitions
  - Created comprehensive Privacy Policy page at /privacy route
  - Updated all locations to "Based in Estonia, Available Globally"
  - Removed all social media references
  - Updated all dates from 2024 to 2025
  - Implemented email functionality with Nodemailer
  - Created /api/contact endpoint to send form submissions to info@erisu.eu
  - Added professional HTML email templates with branding
  - Integrated frontend form with backend API for real email sending

## Features
- **Bilingual support**: Full Estonian and English translations with language toggle
- Modern, professional business services website
- Responsive design with mobile-first approach
- Hero section with call-to-action
- Services showcase section (Consulting, Digital Solutions, Website Building, and Website Modernization)
- Portfolio section showcasing completed projects (currently featuring erisu.eu)
- Catalog of offerings with pricing tiers
- About page with company information
- Contact form for inquiries (sends to info@erisu.eu)
- Privacy Policy and Terms of Service pages
- User authentication system (ready for implementation)
