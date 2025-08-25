#!/bin/bash

# Test script for MediTrack Pro
# This script runs the test suite using Jest and Playwright

# Exit immediately if a command exits with a non-zero status
set -e

# Run Jest tests
npm run test:jest

# Run Playwright tests
npm run test:playwright

# Final message
echo "All tests passed!"
