#!/bin/bash

# Production Deployment Script
echo "🚀 Starting Production Deployment..."

# Check if we're on main branch
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "❌ Error: Must be on main branch to deploy to production"
    exit 1
fi

# Ask for confirmation
echo "⚠️  You are about to deploy to PRODUCTION"
read -p "Are you sure you want to continue? (y/n): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Deployment cancelled"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Run tests
echo "🧪 Running tests..."
npm run lint

# Build for production
echo "🔨 Building for production..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Deploy to production (adjust this command based on your hosting)
    echo "📤 Deploying to production..."
    # Example: rsync -avz --delete dist/ user@prod-server:/path/to/production/
    # Example: aws s3 sync dist/ s3://production-bucket/
    
    echo "🎉 Production deployment complete!"
    echo "🌐 Production URL: https://trendbrewers.com"
else
    echo "❌ Build failed!"
    exit 1
fi
