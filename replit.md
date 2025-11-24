# Burguer SV Rotissería - Restaurant Website

## Overview

This is a food delivery and takeaway website for Burguer SV, a rotisserie restaurant specializing in roasted chicken, empanadas, tartas (savory pies), and other homemade Argentine cuisine. The application provides an appetizing digital menu, promotional offers, ordering capabilities via WhatsApp, and business information including location and hours.

The website follows a mobile-first, conversion-optimized design inspired by food delivery industry leaders (UberEats, Rappi, PedidosYa) with a warm, inviting aesthetic that emphasizes high-quality food photography and easy ordering.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript in single-page application (SPA) architecture using Wouter for client-side routing.

**UI Framework**: shadcn/ui component library (Radix UI primitives) with Tailwind CSS for styling. The design system uses the "new-york" variant with custom color schemes optimized for food presentation (primary orange/red tones for appetite appeal).

**State Management**: TanStack Query (React Query) for server state management with aggressive caching strategies. Query client configured with `staleTime: Infinity` and disabled automatic refetching to minimize server requests.

**Design System**: 
- Typography: Poppins font family (Google Fonts) with hierarchical sizing for hero, headers, and body text
- Color palette: Warm accent colors (primary orange #FF6B35, secondary yellow, accent yellow) designed to stimulate appetite
- Spacing: Tailwind utility-first approach with consistent 4px-based increments
- Components: Custom elevation system with `hover-elevate` and `active-elevate-2` classes for interactive feedback

**Key Architectural Patterns**:
- Componentized layout with reusable UI elements (Header, Hero, Menu, Promos, Footer, etc.)
- Image assets resolved via Vite's URL import system from `attached_assets/generated_images`
- Category-based product filtering with tab navigation
- Responsive grid layouts (1/2/3/4 columns based on viewport)

### Backend Architecture

**Runtime**: Node.js with Express.js framework in ESM module format.

**Development vs Production**:
- Development: Vite dev server middleware with HMR (Hot Module Replacement)
- Production: Pre-built static assets served via Express static middleware

**API Structure**: RESTful API with the following endpoints:
- `GET /api/products` - Fetch all products
- `GET /api/products/category/:category` - Fetch products by category
- `GET /api/products/:id` - Fetch single product
- `GET /api/promos` - Fetch active promotional offers

**Data Access Layer**: Abstract `IStorage` interface with in-memory implementation (`MemStorage`). The interface supports future database integration without changing API logic.

**Build System**:
- Client: Vite bundler with React plugin
- Server: esbuild for fast TypeScript compilation to ESM
- Separate build outputs: `dist/public` for client, `dist/index.js` for server

### Data Storage Solutions

**Current Implementation**: In-memory storage using JavaScript Map data structures with seeded sample data.

**Data Models**:
- Products: id, name, description, price, category, image, available
- Promos: id, title, description, price, originalPrice, image, active
- Categories: Enum of "Pollos", "Tartas", "Pastas", "Guarniciones", "Bebidas", "Postres"

**Schema Definition**: Drizzle ORM schema with PostgreSQL dialect defined but not yet connected. Schema uses:
- `pgTable` definitions with typed columns
- UUID primary keys via `gen_random_uuid()`
- Zod validation schemas via `drizzle-zod` for runtime type safety
- Type inference for TypeScript interfaces

**Migration Strategy**: Drizzle Kit configured for PostgreSQL migrations (output to `./migrations` directory) but database not currently provisioned. The `DATABASE_URL` environment variable is expected but throws if missing.

**Design Rationale**: The storage abstraction allows seamless transition from in-memory to PostgreSQL without refactoring business logic. The schema is production-ready and waiting for database provisioning.

### External Dependencies

**Database**: 
- Planned: Neon serverless PostgreSQL (`@neondatabase/serverless`)
- ORM: Drizzle ORM v0.39.1 with migration support
- Not yet connected - requires `DATABASE_URL` environment variable

**Styling & UI**:
- Tailwind CSS with PostCSS for utility-first styling
- Google Fonts API for Poppins typography
- Radix UI primitives (v1.x) for accessible component foundations
- Lucide React for iconography
- React Icons (specifically `react-icons/si` for WhatsApp icon)

**Development Tools**:
- Vite 5.x for development server and bundling
- TypeScript 5.x with strict mode enabled
- Replit-specific plugins: runtime error modal, cartographer (code mapping), dev banner

**Communication**:
- WhatsApp Web API for order placement (direct deep linking with pre-filled message)
- No email or SMS integrations currently implemented

**Third-Party Services**:
- None integrated yet
- Architecture supports future additions: payment gateways (MercadoPago mentioned in footer), analytics, or delivery platform APIs

**Build & Deploy**:
- Scripts: `dev` (tsx with Vite middleware), `build` (Vite + esbuild), `start` (production Node server)
- No CI/CD configuration present
- Static asset serving in production mode