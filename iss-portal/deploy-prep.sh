#!/bin/bash

# 🚀 ISS Portal - Deployment Preparation Script
# This script helps prepare the project for deployment to Netlify

echo "🛰️  ISS Experience Portal - Deployment Prep"
echo "============================================"
echo ""

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run this script from the iss-portal directory"
    exit 1
fi

echo "✅ Verified project directory"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "✅ Dependencies installed"
echo ""

# Run build
echo "🔨 Building production bundle..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    echo "Please fix the errors above before deploying"
    exit 1
fi

echo ""
echo "✅ Build successful!"
echo ""

# Check if dist folder exists
if [ -d "dist" ]; then
    echo "📊 Build statistics:"
    echo "   Files in dist/:"
    ls -lh dist/ | grep -v "^d" | wc -l | xargs echo "   "
    echo "   Total size:"
    du -sh dist/ | awk '{print "   " $1}'
    echo ""
fi

# Check if netlify.toml exists
if [ -f "netlify.toml" ]; then
    echo "✅ netlify.toml found"
else
    echo "⚠️  netlify.toml not found"
    echo "   This file is needed for proper SPA routing"
fi

echo ""
echo "🎯 Next steps:"
echo ""
echo "1. Commit your changes:"
echo "   git add ."
echo "   git commit -m \"Ready for deployment\""
echo "   git push origin main"
echo ""
echo "2. Deploy to Netlify (choose one):"
echo ""
echo "   Option A - Via Dashboard (Recommended):"
echo "   • Go to https://app.netlify.com/"
echo "   • Click 'Add new site' → 'Import from Git'"
echo "   • Select your GitHub repository"
echo "   • Configure:"
echo "     - Base directory: iss-portal"
echo "     - Build command: npm run build"
echo "     - Publish directory: iss-portal/dist"
echo ""
echo "   Option B - Via CLI:"
echo "   npm install -g netlify-cli"
echo "   netlify login"
echo "   netlify init"
echo "   netlify deploy --prod"
echo ""
echo "3. After deployment:"
echo "   • Your site will be live at: https://[site-name].netlify.app"
echo "   • You can customize the site name in Netlify Dashboard"
echo "   • HTTPS is automatic"
echo "   • Future git pushes will auto-deploy"
echo ""
echo "📚 For detailed instructions, see: DEPLOYMENT_GUIDE.md"
echo ""
echo "✨ Happy deploying!"
