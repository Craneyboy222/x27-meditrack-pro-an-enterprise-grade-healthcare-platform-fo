#!/bin/bash

# Deployment script for MediTrack Pro
# This script builds and deploys the application using Docker and Kubernetes

# Exit immediately if a command exits with a non-zero status
set -e

# Build Docker image
DOCKER_IMAGE_NAME="meditrack-pro"
DOCKER_TAG="latest"
docker build -t $DOCKER_IMAGE_NAME:$DOCKER_TAG .

# Push Docker image to registry
# Note: Configure your Docker registry credentials accordingly
docker push $DOCKER_IMAGE_NAME:$DOCKER_TAG

# Deploy to Kubernetes
# Note: Update the Kubernetes configuration files as needed
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml

# Final message
echo "Deployment complete!"
