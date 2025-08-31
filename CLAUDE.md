# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server on localhost:3000
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint to check code quality

## Project Architecture

This is a Next.js 14 application using the App Router with the following structure:

### Core Architecture
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom gradient configurations
- **TypeScript**: Full TypeScript support with strict mode enabled
- **Components**: Client and Server Components mixed architecture

### Key Directories
- `src/app/` - App Router pages with nested routing
- `src/components/` - Reusable React components
- `public/` - Static assets including hero images

### Page Structure
The application follows a landing page pattern with hero sections:

1. **Home** (`/`) - Main landing page with "Professional Cloud Hosting" hero
2. **Performance** (`/performance`) - Performance-focused hero page
3. **Reliability** (`/reliability`) - Reliability-focused hero page  
4. **Scale** (`/scale`) - Scalability-focused hero page

### Dashboard Section
- Located at `/dashboard/` with its own layout and template
- Includes nested routes: `/dashboard/about` and `/dashboard/settings`
- Uses client-side state management with useState hooks
- Demonstrates Next.js layout and template patterns

### Component Architecture
- **Header Component** (`src/components/header.tsx`) - Navigation with active state highlighting
- **Hero Component** (`src/components/hero.tsx`) - Reusable hero section with background images
- Both components use TypeScript interfaces for type safety

### Routing and Navigation
- Main navigation links to Performance, Reliability, and Scale pages
- Dashboard has its own sub-navigation
- Active link highlighting using `usePathname` hook
- All routing handled via Next.js Link component

### Image Handling
- Uses Next.js Image component for optimized images
- Static imports from public directory
- Hero images with gradient overlays for better text readability

### State Management
- Client components use React hooks (useState)
- Dashboard layout maintains independent state
- Template components demonstrate state persistence across navigation

### Styling Approach
- Tailwind CSS utility-first approach
- Custom gradient configurations in tailwind.config.ts
- Responsive design with container-based layouts
- Consistent spacing and typography system

### TypeScript Configuration
- Path aliases configured: `@/*` maps to `./src/*`
- Strict TypeScript mode enabled
- Next.js plugin integration for type checking