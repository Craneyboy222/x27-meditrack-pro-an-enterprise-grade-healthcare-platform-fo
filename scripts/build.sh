#!/bin/bash

# Build script for MediTrack Pro
# This script builds the application for production

# Exit immediately if a command exits with a non-zero status
set -e

# Install dependencies
npm install

# Build the frontend
npm run build:frontend

# Build the backend
npm run build:backend

# Final message
echo "Build complete!"
