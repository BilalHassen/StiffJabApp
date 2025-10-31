/**
 * Prisma Configuration File (prisma.config.js)
 * 
 * This file tells Prisma HOW to connect to your database and WHERE to find things.
 * It's separate from schema.prisma because it handles connection settings.
 * 
 * Why this file exists:
 * - Allows you to configure database connections using environment variables
 * - Separates connection logic from schema definition
 * - Enables different configs for dev/prod environments
 */

// Load environment variables from .env file into process.env
// This must be first so DATABASE_URL is available when we use env() below
import "dotenv/config";

// Import Prisma's config utilities
// - defineConfig: Creates a Prisma config object
// - env: Safely reads environment variables (throws error if missing)
import { defineConfig, env } from "prisma/config";

// Export the Prisma configuration
export default defineConfig({
  // Path to your Prisma schema file (where you define your database models)
  schema: "prisma/schema.prisma",
  
  // Migration settings
  migrations: {
    // Where Prisma will store migration files when you run: npx prisma migrate dev
    // Migrations are SQL files that track database schema changes over time
    path: "prisma/migrations",
  },
  
  // Database engine to use
  // "classic" = standard Prisma query engine (good for most cases)
  engine: "classic",
  
  // Database connection settings
  datasource: {
    // Connection string for your database
    // Reads DATABASE_URL from .env file
    // Format: postgresql://user:password@host:port/database
    url: env("DATABASE_URL"),
    
    // Optional: Direct connection URL (used for migrations)
    // If you have connection pooling (like Supabase), you might want:
    // directUrl: env("DIRECT_URL"),  // Uncomment if needed for migrations
  },
});
