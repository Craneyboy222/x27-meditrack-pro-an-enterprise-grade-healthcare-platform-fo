#!/bin/bash

# Database seeding script for MediTrack Pro
# This script seeds the database with initial data

# Exit immediately if a command exits with a non-zero status
set -e

# Seed the database
npx prisma db seed

# Final message
echo "Database seeding complete!"
