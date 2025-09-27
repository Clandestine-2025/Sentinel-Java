# Overview

Sentinel is a professional security application designed for security operations and mission management. The system serves both security agents and clients, providing features like mission tracking, secure communications, real-time location monitoring, and equipment management. Built with a modern web stack, it emphasizes security and real-time capabilities for professional security services.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Full-Stack Architecture
The application uses a monorepo structure with three main directories:
- **client/**: React frontend with TypeScript and Vite
- **server/**: Express.js backend with TypeScript
- **shared/**: Common schemas and types used by both client and server

## Frontend Architecture
- **Framework**: React with TypeScript, built using Vite
- **UI Components**: Shadcn/UI component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design system for dark theme and tactical aesthetics
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for client-side routing
- **Real-time Communication**: WebSocket integration for live updates

## Backend Architecture
- **Framework**: Express.js with TypeScript and ESM modules
- **API Design**: RESTful endpoints with WebSocket support for real-time features
- **Session Management**: Express sessions with PostgreSQL storage
- **Authentication**: Replit Auth integration with OpenID Connect
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (Neon serverless)
- **Schema Structure**:
  - User management with role-based access (agents vs clients)
  - Agent profiles with security clearances and certifications
  - Mission management with status tracking
  - Secure messaging system
  - Location tracking for missions
  - Equipment management for agents

## Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Role-based Access**: Agent and client roles with different permissions
- **Security**: Secure cookies with proper configuration for production

## Real-time Features
- **WebSocket Server**: Integrated with Express server for live updates
- **Use Cases**: Mission updates, location tracking, secure messaging
- **Connection Management**: Automatic reconnection and error handling

## Security Measures
- **Database Encryption**: Configured for SQLCipher (though using Neon PostgreSQL)
- **Session Security**: Secure cookie configuration with proper expiration
- **Input Validation**: Zod schemas for request/response validation
- **CORS Protection**: Configured for specific domains in production

## Development Tools
- **Build System**: Vite for frontend, esbuild for backend production builds
- **Type Safety**: Full TypeScript coverage across the stack
- **Database Migrations**: Drizzle Kit for schema management
- **Hot Reload**: Development server with automatic reloading

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection Pooling**: @neondatabase/serverless for optimized connections

## Authentication
- **Replit Auth**: OAuth 2.0 provider with OpenID Connect discovery
- **Session Management**: connect-pg-simple for PostgreSQL session storage

## UI Framework
- **Shadcn/UI**: Complete component library built on Radix UI
- **Radix UI**: Primitive components for accessibility and interaction
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography

## Development Platform
- **Replit Integration**: Development environment with cartographer plugin
- **Replit Runtime**: Error overlay and development banner integration

## Real-time Communication
- **WebSocket (ws)**: Native WebSocket implementation for real-time features
- **TanStack Query**: Advanced data fetching and caching with real-time updates

## Form Handling
- **React Hook Form**: Form state management with validation
- **Hookform Resolvers**: Integration with Zod for schema validation

## Utilities
- **Date-fns**: Date manipulation and formatting
- **Class Variance Authority**: Component variant management
- **clsx**: Conditional className utility