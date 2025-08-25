#!/bin/bash

# Database migration script for MediTrack Pro
# This script runs Prisma migrations to update the database schema

# Exit immediately if a command exits with a non-zero status
set -e

# Run Prisma migrations
npx prisma migrate deploy

# Final message
echo "Database migrations applied successfully!"
