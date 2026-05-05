#!/bin/bash

# Staging Deployment Script
echo "🚀 Starting Staging Deployment..."

# Check if we're on main branch
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "❌ Error: Must be on main branch to deploy to staging"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Run tests (if any)
echo "🧪 Running tests..."
npm run lint

# Build for staging
echo "🔨 Building for staging..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Deploy to staging (adjust this command based on your hosting)
    echo "📤 Deploying to staging..."
    # Example: rsync -avz --delete dist/ user@staging-server:/path/to/staging/
    # Example: aws s3 sync dist/ s3://staging-bucket/
    
    echo "🎉 Staging deployment complete!"
    echo "🌐 Staging URL: https://staging.trendbrewers.com"
else
    echo "❌ Build failed!"
    exit 1
fi
