# Ajeet Mundan Barber Shop Website

## Overview

This is a modern, responsive website for Ajeet Mundan Barber Shop in Fremont, California. The application is built as a full-stack web solution featuring a React frontend with TypeScript, an Express.js backend, and PostgreSQL database integration through Drizzle ORM. The website showcases the barber shop's services, business hours, and contact information with a professional, elegant design.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon Database)
- **Session Management**: PostgreSQL-backed sessions via connect-pg-simple
- **Development**: Hot module replacement via Vite middleware integration

### Database Architecture
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Migration System**: Drizzle Kit for schema migrations
- **Connection**: Neon Database serverless PostgreSQL
- **Fallback Storage**: In-memory storage implementation for development

## Key Components

### Frontend Components
1. **Layout Components**
   - Header with navigation and mobile menu
   - Hero section with call-to-action buttons
   - Services showcase with grid layout
   - Business hours display
   - Contact information and location
   - Footer with business details

2. **UI System**
   - Comprehensive shadcn/ui component library
   - Custom design tokens via CSS variables
   - Responsive design with mobile-first approach
   - Accessibility-focused components

3. **Routing System**
   - Single-page application with client-side routing
   - Home page as primary route
   - About Us page with owner biography and business story
   - Dedicated booking page with Appointy integration
   - 404 error handling

### Backend Components
1. **Server Infrastructure**
   - Express.js application with TypeScript
   - Request logging middleware
   - Error handling middleware
   - Static file serving in production

2. **Database Layer**
   - User schema with authentication fields
   - Type-safe database operations
   - Migration management system

3. **Storage Interface**
   - Abstract storage interface for CRUD operations
   - In-memory implementation for development
   - PostgreSQL implementation ready for production

## Data Flow

### Client-Server Communication
1. Frontend makes HTTP requests to `/api` endpoints
2. Express.js server processes requests with middleware pipeline
3. Storage layer handles database operations
4. Responses sent back to client with appropriate error handling

### State Management
1. TanStack Query manages server state and caching
2. Local component state for UI interactions
3. Session-based authentication (infrastructure ready)

### Development Workflow
1. Vite dev server handles frontend development
2. TSX server runs Express.js backend
3. Hot module replacement for rapid development
4. TypeScript compilation for type safety

## External Dependencies

### Core Dependencies
- **Database**: Neon Database (PostgreSQL)
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Icons**: Font Awesome, Lucide React
- **Images**: Unsplash for high-quality stock photography

### Development Tools
- **Replit Integration**: Development banner and cartographer plugin
- **Build Tools**: esbuild for production bundling
- **Type Checking**: TypeScript compiler with strict mode

### UI Libraries
- **Radix UI**: Comprehensive primitive components
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component system

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React application to `dist/public`
2. **Backend Build**: esbuild bundles Express server to `dist/index.js`
3. **Database Setup**: Drizzle migrations applied to PostgreSQL

### Environment Configuration
- **Development**: Local development with hot reloading
- **Production**: Bundled application with static file serving
- **Database**: Environment-based DATABASE_URL configuration

### Scripts
- `npm run dev`: Development server with hot reloading
- `npm run build`: Production build for both frontend and backend
- `npm run start`: Production server startup
- `npm run db:push`: Apply database schema changes

## Changelog

```
Changelog:
- June 29, 2025. Initial setup - Created modernized barber shop website with professional styling
- June 29, 2025. Added booking functionality - Integrated Appointy booking system with dedicated page
- June 30, 2025. Created About Us page - Added comprehensive owner biography and business story
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```