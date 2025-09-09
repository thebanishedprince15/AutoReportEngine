# ReportAI - AI-Powered Report Generation Platform

## Overview

ReportAI is a full-stack web application that enables users to generate AI-powered reports from various data sources. The platform integrates with multiple business tools (Shopify, Google Analytics, Facebook Ads, etc.) and uses AI to create customized reports with charts, tables, and insights. Built with a modern TypeScript stack featuring React frontend, Express backend, PostgreSQL database with Drizzle ORM, and Google's Gemini AI for report generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for the user interface
- **Wouter** for client-side routing instead of React Router
- **shadcn/ui** component library with Radix UI primitives for consistent UI components
- **Tailwind CSS** for styling with custom design tokens and dark/light theme support
- **TanStack Query** for server state management and API caching
- **Vite** as the build tool with development server
- Component-based architecture with dashboard, reports, data sources, and settings pages

### Backend Architecture
- **Express.js** server with TypeScript
- **Session-based authentication** using express-session with Passport.js for local strategy
- **RESTful API** design with routes for auth, reports, data sources, and user stats
- **Middleware** for request logging, error handling, and session management
- **OAuth integration** setup for third-party data source connections (Shopify, Google, Facebook)
- **File upload support** for CSV/Excel data imports

### Database Design
- **PostgreSQL** with Drizzle ORM for type-safe database operations
- **User management** with subscription tiers and API usage tracking
- **Data sources** table for storing OAuth tokens and connection status
- **Reports** table with JSONB fields for flexible component storage and generated content
- **Report exports** table for tracking downloads and file formats
- Database migrations managed through Drizzle Kit

### AI Integration
- **Google Gemini AI** (via @google/genai) for intelligent report generation
- **Structured report generation** with configurable sections, chart types, and insights
- **Dynamic prompt engineering** based on data source type and user requirements
- **JSON schema validation** for AI responses to ensure consistent output format

### Authentication & Authorization
- **Local authentication** with bcrypt password hashing
- **Session-based auth** with secure cookie configuration
- **OAuth 2.0 flows** for third-party integrations
- **Role-based access** through subscription tiers (free, premium, enterprise)
- **API rate limiting** based on user subscription level

### State Management
- **Server state** managed by TanStack Query with optimistic updates
- **Client state** handled by React hooks and context for theme management
- **Form state** using React Hook Form with Zod validation
- **Session persistence** through server-side session storage

## External Dependencies

### Payment Processing
- **Stripe** integration for subscription management and payment processing
- Stripe React components for checkout flows
- Webhook handling for subscription events

### Data Source Integrations
- **OAuth 2.0 providers**: Shopify, Google Analytics, Facebook Ads, Instagram
- **File upload support**: CSV, XLSX file processing
- **API connectors** for various e-commerce and analytics platforms
- Connection status monitoring and token refresh handling

### Database & Hosting
- **NeonDB** as PostgreSQL hosting provider (via @neondatabase/serverless)
- **Drizzle ORM** with connection pooling for database operations
- Environment-based configuration for database connections

### AI & Analytics
- **Google Gemini AI** for natural language processing and report generation
- **Structured data processing** for converting raw data into meaningful insights
- **Chart generation** supporting bar, line, pie, and area chart types

### Development & Deployment
- **Replit integration** with development banners and error overlays
- **Vite plugins** for enhanced development experience
- **TypeScript** with strict configuration for type safety
- **PostCSS** and Autoprefixer for CSS processing

### UI & Design System
- **Radix UI** primitives for accessible component foundations
- **Lucide React** for consistent iconography
- **Class Variance Authority** for component variant management
- **Font integrations** from Google Fonts (Architects Daughter, DM Sans, Fira Code, Geist Mono)

### Development Tools
- **ESBuild** for server-side bundling in production
- **Hot Module Replacement** in development
- **Path aliases** configured for clean imports (@, @shared, @assets)
- **Comprehensive TypeScript configuration** with strict type checking