# Overview

This is a NewsAI application - an AI-powered news platform that fetches news articles from RSS feeds, rewrites them using AI (GPT-5), and presents them in a modern web interface. The application automatically processes news content to create original, rewritten articles while maintaining factual accuracy.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for Home, Article details, and 404
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Component Structure**: 
  - Reusable UI components in `/components/ui/`
  - Feature components like Header, Footer, NewsCard, HeroSection, Sidebar
  - Pages for different routes (Home, Article, NotFound)

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Structure**: RESTful API with routes for articles, categories, newsletters, and search
- **Data Layer**: Abstract storage interface (`IStorage`) with in-memory implementation (`MemStorage`)
- **Services**: 
  - `NewsService` for fetching RSS feeds from Google News
  - `AIService` for rewriting articles using OpenAI GPT-5
- **Development Setup**: Vite middleware integration for development with HMR support

## Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema**: Tables for users, articles, categories, and newsletters with proper relationships
- **Migration System**: Drizzle Kit for database migrations and schema management
- **Current Implementation**: In-memory storage for development with interface for easy database integration

## Authentication and Authorization
- **User System**: Basic user authentication with admin roles
- **Session Management**: PostgreSQL session storage using connect-pg-simple
- **Security**: Password-based authentication with user roles and permissions

## External Dependencies

### Core Technologies
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM with Zod schema validation
- **AI Service**: OpenAI API (GPT-5) for content rewriting
- **News Sources**: Google News RSS feeds for multiple categories

### Development Tools
- **Build System**: Vite with React plugin and Replit-specific plugins
- **Package Management**: npm with TypeScript configuration
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer

### API Integrations
- **News Fetching**: XML2JS for parsing RSS feeds from Google News
- **Content Processing**: OpenAI API for intelligent article rewriting
- **Session Storage**: PostgreSQL-based session management

### UI Libraries
- **Component Library**: Extensive Radix UI primitives collection
- **Icons**: Lucide React icon library
- **Utilities**: Class Variance Authority for component variants, clsx for conditional classes
- **Form Handling**: React Hook Form with Hookform resolvers

The application follows a modular architecture with clear separation between frontend and backend concerns, utilizing modern web development practices and tools for a scalable news platform.