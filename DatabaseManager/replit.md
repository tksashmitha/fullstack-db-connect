# Overview

DataManager Pro is a full-stack web application for managing database records with a focus on user, product, and order management. The application features a modern React frontend with a comprehensive admin dashboard, backed by an Express.js server and PostgreSQL database. It provides CRUD operations for users, products, and orders with real-time statistics and a responsive design optimized for both desktop and mobile devices.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Radix UI primitives with shadcn/ui components for consistent, accessible design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API with structured error handling and request logging
- **Session Management**: Express sessions with PostgreSQL session store
- **Build Process**: ESBuild for fast server-side bundling

## Database Design
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Core Tables**: Users, Products, Orders with proper foreign key relationships
- **Data Types**: Uses enums for status and role fields, stores monetary values in cents
- **Relationships**: One-to-many relationships between users and orders, products and orders

## Development Architecture
- **Monorepo Structure**: Shared schema and types between client and server
- **Hot Reload**: Vite development server with Express middleware integration
- **Type Safety**: Shared TypeScript types across frontend and backend
- **Code Organization**: Feature-based component structure with reusable UI components

## UI/UX Design Patterns
- **Design System**: Consistent component library with variant-based styling
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Navigation**: Sidebar navigation with active state management
- **Data Display**: Table-based views with search, filtering, and pagination capabilities
- **Forms**: Modal-based forms with real-time validation and error handling

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and schema management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling
- **Radix UI**: Headless UI primitives for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe component variants
- **clsx**: Conditional className utilities

## Development Tools
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition
- **date-fns**: Date manipulation and formatting utilities
- **Wouter**: Lightweight routing for React applications

## Build and Development
- **Vite**: Build tool and development server
- **ESBuild**: Fast bundling for production builds
- **TypeScript**: Static type checking and modern JavaScript features
- **PostCSS**: CSS processing with Tailwind CSS integration

## Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting during development
- **@replit/vite-plugin-cartographer**: Development tooling integration
- **@replit/vite-plugin-dev-banner**: Development environment indicators