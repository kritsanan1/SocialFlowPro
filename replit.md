# AI Social Media Manager

## Overview

An advanced AI-powered social media management platform that helps users create, schedule, and analyze social media posts across multiple platforms. The application leverages artificial intelligence to provide content optimization suggestions, automated scheduling, and comprehensive analytics. Built with modern web technologies, it features a responsive dashboard for managing posts, team collaboration tools, and real-time performance tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Theme System**: Custom theme provider supporting light/dark modes with system preference detection

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for end-to-end type safety
- **Database ORM**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Design**: RESTful endpoints with structured error handling and logging middleware
- **Build Process**: ESBuild for fast server-side compilation

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon Database for structured data
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **Data Models**: 
  - Users with profile management and authentication
  - Posts with multi-platform support and scheduling
  - Analytics for performance tracking across platforms
  - Teams for collaborative workspace management
  - AI suggestions for content optimization
  - Post history for audit trails and publishing status

### Authentication and Authorization
- **Session Management**: Mock user system (prepared for full authentication integration)
- **User Context**: Centralized user state management
- **Multi-tenant Support**: Team-based access control and collaboration features

## External Dependencies

### Third-party Services
- **Ayrshare API**: Multi-platform social media posting service for publishing to Twitter, Facebook, Instagram, LinkedIn, TikTok, and Pinterest
- **Replit Integration**: Development environment integration with error overlay and cartographer plugins

### UI Component Libraries
- **Radix UI**: Comprehensive collection of unstyled, accessible UI primitives
- **Lucide React**: Modern icon library with consistent styling
- **React Icons**: Additional icon sets including platform-specific social media icons

### Development Tools
- **TypeScript**: Static type checking across the entire application stack
- **ESLint/Prettier**: Code quality and formatting (configured but not visible in current files)
- **PostCSS**: CSS processing with Tailwind CSS integration

### Key Features
- **AI-Powered Content Suggestions**: Intelligent recommendations for post optimization based on historical data and engagement patterns
- **Multi-Platform Publishing**: Unified interface for scheduling posts across major social platforms
- **Real-time Analytics**: Performance tracking with customizable dashboard metrics
- **Team Collaboration**: Role-based access control and collaborative content management
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark/Light Theme**: System-aware theme switching with user preference persistence