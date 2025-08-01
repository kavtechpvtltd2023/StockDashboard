#!/bin/bash

echo "🚀 Deploying Stock & ETF Dashboard..."

# Build the application
echo "📦 Building application..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🌐 Your app is now available at:"
    echo "   Local: http://localhost:5000"
    echo ""
    echo "📋 To deploy to web platforms:"
    echo ""
    echo "1. Netlify Drop (Easiest):"
    echo "   - Go to https://app.netlify.com/drop"
    echo "   - Drag and drop the 'build' folder"
    echo "   - Get a public URL instantly"
    echo ""
    echo "2. Vercel:"
    echo "   - Install: npm i -g vercel"
    echo "   - Run: vercel"
    echo ""
    echo "3. GitHub Pages:"
    echo "   - Push to GitHub"
    echo "   - Enable GitHub Pages in repository settings"
    echo ""
    echo "4. Surge.sh:"
    echo "   - Install: npm i -g surge"
    echo "   - Run: surge build"
    echo ""
    echo "📁 Build files are in the 'build' directory"
else
    echo "❌ Build failed!"
    exit 1
fi