# Overview

This is a full-stack web application featuring a Pokemon-themed 3D platformer game. The project combines a React Three Fiber-based 3D game with an Express.js backend and PostgreSQL database. The game allows players to control Pikachu through various levels, collecting items and battling enemies in a browser-based 3D environment.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and leverages several key technologies:
- **React Three Fiber** for 3D rendering and game mechanics
- **Vite** as the build tool and development server
- **TailwindCSS** with Radix UI components for styling
- **Zustand** for state management across game components
- **TanStack Query** for server state management

The game architecture separates concerns into distinct layers:
- Game logic is handled through custom stores (useGameState, useAudio, useGame)
- 3D rendering components are organized in the `/components/game/` directory
- UI components follow a modular pattern using Radix primitives

## Backend Architecture
The backend follows a minimal Express.js structure:
- **Express.js** server with TypeScript
- **Route registration** pattern for API endpoints
- **Storage abstraction** layer supporting both in-memory and database persistence
- **Error handling** middleware for consistent API responses

The server uses a storage interface pattern that allows switching between memory-based storage (for development) and database storage (for production) without changing application logic.

## Data Storage
The application uses a dual storage approach:
- **Development**: In-memory storage using JavaScript Maps
- **Production**: PostgreSQL database with Drizzle ORM
- **Database migrations** managed through Drizzle Kit
- **Connection pooling** via Neon Database serverless driver

The schema currently defines a basic user system with username/password authentication, designed to be extended for game features like leaderboards and save states.

## Game Architecture
The 3D game is built on React Three Fiber with the following systems:
- **Physics simulation** using custom gravity and collision detection
- **Entity management** for players, enemies, and collectibles
- **Audio system** with background music and sound effects
- **Input handling** through keyboard controls (WASD/Arrow keys + Space/X)
- **Camera system** with smooth following behavior

Game state is managed through Zustand stores that handle player movement, enemy AI, collision detection, and score tracking. The game supports multiple levels with procedurally placed platforms and enemies.

# External Dependencies

## Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database operations and migrations
- **Connect-pg-simple**: Session storage for Express

## Frontend Libraries
- **React Three Fiber**: 3D rendering engine based on Three.js
- **React Three Drei**: Helper components for common 3D patterns
- **Radix UI**: Accessible component primitives
- **Zustand**: Lightweight state management
- **TanStack Query**: Server state synchronization

## Development Tools
- **Vite**: Build tool with HMR and TypeScript support
- **ESBuild**: Fast TypeScript compilation for production
- **TailwindCSS**: Utility-first CSS framework
- **TypeScript**: Static type checking across the entire stack

The application is configured for deployment on Replit with automatic database provisioning and environment variable management.