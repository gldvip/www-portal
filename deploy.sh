#!/bin/bash
# CCCode Official Website - Deployment Script
# Usage: ./deploy.sh

set -e

echo "🚀 Deploying CCCode Official Website..."

# Git pull
echo "📥 Pulling latest code..."
git pull

# Build and restart Docker containers
echo "🐳 Building and starting Docker containers..."
docker-compose down
docker-compose up -d --build

echo "✅ Deployment complete!"
echo "🌐 Website is running at http://localhost:3002"
