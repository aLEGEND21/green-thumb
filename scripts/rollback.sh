#!/bin/bash
set -e  # Exit on any error

echo "🔄 Starting rollback..."

# Navigate to project root
cd "$(dirname "$0")/.."

# Check if we have a last successful deploy recorded
if [ ! -f .last-successful-deploy ]; then
  echo "❌ No previous successful deployment found!"
  echo "💡 Run deploy.sh first to create a rollback point."
  exit 1
fi

# Get the last successful commit
LAST_GOOD_COMMIT=$(cat .last-successful-deploy)
echo "📦 Rolling back to commit: $(echo $LAST_GOOD_COMMIT | cut -c1-7)"

# Log timestamp
echo "🕒 Rollback started at: $(date)"

# Stop current container
echo "🛑 Stopping current container..."
docker stop green-thumb-app 2>/dev/null || true
docker rm green-thumb-app 2>/dev/null || true

# Checkout the last good commit
echo "⏪ Checking out last successful commit..."
git checkout $LAST_GOOD_COMMIT

# Build Docker image from the rollback commit
echo "🔨 Building Docker image from rollback commit..."
docker build -t green-thumb:rollback .

# Start container with rollback image
echo "⚙️ Starting container with rollback image..."
docker run -d \
  --name green-thumb-app \
  --restart unless-stopped \
  -p 2004:2004 \
  --network nginx-proxy \
  green-thumb:rollback

# Wait a moment for the container to start
echo "⏳ Waiting for container to start..."
sleep 5

# Check if container is running
if docker ps | grep -q green-thumb-app; then
  echo "✅ Rollback successful!"
  echo "🌐 Application should be available at http://localhost:2004"
else
  echo "❌ Rollback failed!"
  echo "📋 Container logs:"
  docker logs green-thumb-app
  exit 1
fi

# Show running containers
echo "📊 Current running containers:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo "✅ Rollback completed!"
echo "🕒 Rollback completed at: $(date)"
echo "💡 Remember to investigate the issue and redeploy when ready."
