#!/bin/bash

# Setup script for MediTrack Pro
# This script installs necessary dependencies and prepares the environment

# Exit immediately if a command exits with a non-zero status
set -e

# Update system packages
sudo apt-get update -y

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Docker
sudo apt-get install -y apt-transport-https ca-certificates curl gnupg-agent software-properties-common
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable"
sudo apt-get update -y
sudo apt-get install -y docker-ce docker-ce-cli containerd.io

# Install Kubernetes (kubectl)
sudo apt-get update && sudo apt-get install -y apt-transport-https
echo "deb https://apt.kubernetes.io/ kubernetes-xenial main" | sudo tee -a /etc/apt/sources.list.d/kubernetes.list
curl -s https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo apt-key add -
sudo apt-get update -y
sudo apt-get install -y kubectl

# Install Prisma
npm install -g prisma

# Install additional project dependencies
npm install

# Setup environment variables
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Please configure the .env file with your settings"
fi

# Generate Prisma client
npx prisma generate

# Final message
echo "Setup complete!"
