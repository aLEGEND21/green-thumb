#!/bin/bash
set -e  # Exit on any error

echo "🚀 Starting deployment..."

# Navigate to project root
cd "$(dirname "$0")/.."

# Log timestamp and latest commit
echo "📦 Latest commit: $(git rev-parse --short HEAD)"
echo "🕒 Deploy started at: $(date)"

# Pull latest changes (already done by GitHub Actions, but safe here too)
echo "🔄 Pulling latest changes from main..."
git pull origin main

# Save this commit as the known-good one (in case rollback is needed)
echo "💾 Marking current commit as last known good..."
git rev-parse HEAD > .last-successful-deploy

# Copy .env to Docker build context (if needed)
if [ -f .env ]; then
  echo "📁 Environment file found, will be included in build context..."
fi

# Build Docker image
echo "🔨 Building Docker image..."
docker build -t green-thumb:latest .

# Stop and remove existing container if it exists
echo "🛑 Stopping old container..."
docker stop green-thumb-app 2>/dev/null || true
docker rm green-thumb-app 2>/dev/null || true

# Start new container in detached mode
echo "⚙️ Starting new container..."
docker run -d \
  --name green-thumb-app \
  --restart unless-stopped \
  -p 2004:2004 \
  --network nginx-proxy \
  green-thumb:latest

# Wait a moment for the container to start
echo "⏳ Waiting for container to start..."
sleep 5

# Check if container is running
if docker ps | grep -q green-thumb-app; then
  echo "✅ Container is running successfully!"
  echo "🌐 Application should be available at http://localhost:2004"
else
  echo "❌ Container failed to start!"
  echo "📋 Container logs:"
  docker logs green-thumb-app
  exit 1
fi

# Prune unused Docker images
echo "🧹 Pruning unused Docker images..."
docker image prune -f

# Show running containers
echo "📊 Current running containers:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo "✅ Deployment successful!"
echo "🕒 Deploy completed at: $(date)"
