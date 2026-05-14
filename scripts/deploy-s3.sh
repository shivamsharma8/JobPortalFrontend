#!/bin/bash

# HireConnect Angular Frontend — S3 Deployment Script
# Prerequisites:
#   - AWS CLI installed and configured with credentials
#   - S3 bucket created
#   - (Optional) CloudFront distribution pointing to the S3 bucket
#
# Usage:
#   chmod +x scripts/deploy-s3.sh
#   ./scripts/deploy-s3.sh <s3-bucket-name> [cloudfront-distribution-id]
#
# Examples:
#   ./scripts/deploy-s3.sh my-hire-connect-bucket
#   ./scripts/deploy-s3.sh my-hire-connect-bucket E123ABC456DEF

set -e

# Configuration
S3_BUCKET="${1:-}"
CLOUDFRONT_DIST_ID="${2:-}"
BUILD_DIR="dist/hire-connect/browser"

# Validate bucket name
if [ -z "$S3_BUCKET" ]; then
    echo "❌ Error: S3 bucket name not provided."
    echo ""
    echo "Usage: ./scripts/deploy-s3.sh <s3-bucket-name> [cloudfront-distribution-id]"
    echo ""
    echo "Examples:"
    echo "  ./scripts/deploy-s3.sh my-hire-connect-bucket"
    echo "  ./scripts/deploy-s3.sh my-hire-connect-bucket E123ABC456DEF"
    exit 1
fi

# Check if build directory exists
if [ ! -d "$BUILD_DIR" ]; then
    echo "⚠️  Build directory not found. Building the app..."
    npm run build
fi

echo "🚀 Deploying HireConnect to S3: $S3_BUCKET"
echo ""

# Step 1: Sync build to S3
echo "📦 Uploading files to S3..."
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET" \
    --delete \
    --cache-control "public, max-age=3600" \
    --exclude "index.html" \
    --exclude "*.json" \
    --exclude "*.map"

# Step 2: Upload index.html with no-cache policy
echo "📄 Uploading index.html (no-cache)..."
aws s3 cp "$BUILD_DIR/index.html" "s3://$S3_BUCKET/index.html" \
    --cache-control "public, max-age=0, must-revalidate" \
    --content-type "text/html"

# Step 3: Invalidate CloudFront cache (if distribution ID provided)
if [ -n "$CLOUDFRONT_DIST_ID" ]; then
    echo "🔄 Invalidating CloudFront distribution: $CLOUDFRONT_DIST_ID"
    aws cloudfront create-invalidation \
        --distribution-id "$CLOUDFRONT_DIST_ID" \
        --paths "/*"
    echo "✅ CloudFront cache invalidated."
fi

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Your app is now live at:"
echo "  S3: https://$S3_BUCKET.s3.amazonaws.com"
echo "  (Enable static website hosting in S3 settings for a proper domain)"
if [ -n "$CLOUDFRONT_DIST_ID" ]; then
    echo "  CloudFront: Check your distribution URL in AWS console"
fi
