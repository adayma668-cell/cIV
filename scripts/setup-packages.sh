#!/bin/bash

# 📦 Package Setup Script
# This script sets up the monorepo package structure and installs dependencies

set -e  # Exit on any error

echo "🚀 Setting up cIV packages..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ] || [ ! -d "cIV" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

# Navigate to cIV directory
cd cIV

print_status "Creating package directories..."

# Create package directories
PACKAGES=("ui" "hooks" "utils" "config")

for package in "${PACKAGES[@]}"; do
    mkdir -p "packages/$package/src"
    print_status "Created packages/$package/src"
done

print_status "Installing package dependencies..."

# Install dependencies for each package
for package in "${PACKAGES[@]}"; do
    if [ -f "packages/$package/package.json" ]; then
        print_status "Installing dependencies for $package package..."
        cd "packages/$package"
        npm install
        cd "../.."
        print_success "Dependencies installed for $package"
    else
        print_warning "No package.json found for $package, skipping dependency installation"
    fi
done

print_status "Building packages..."

# Build all packages
for package in "${PACKAGES[@]}"; do
    if [ -f "packages/$package/package.json" ]; then
        print_status "Building $package package..."
        cd "packages/$package"
        if npm run build 2>/dev/null; then
            print_success "Built $package package"
        else
            print_warning "Build script not found or failed for $package"
        fi
        cd "../.."
    fi
done

print_status "Setting up main project to use packages..."

# Update main project package.json to include local packages
if command -v jq &> /dev/null; then
    print_status "Updating main project dependencies..."
    
    # Add local package dependencies
    jq '.dependencies["@continuous-intelligence/civ-ui"] = "file:./packages/ui"' package.json > package.tmp.json && mv package.tmp.json package.json
    jq '.dependencies["@continuous-intelligence/civ-hooks"] = "file:./packages/hooks"' package.json > package.tmp.json && mv package.tmp.json package.json
    jq '.dependencies["@continuous-intelligence/civ-utils"] = "file:./packages/utils"' package.json > package.tmp.json && mv package.tmp.json package.json
    jq '.dependencies["@continuous-intelligence/civ-config"] = "file:./packages/config"' package.json > package.tmp.json && mv package.tmp.json package.json
    
    print_success "Updated main project dependencies"
else
    print_warning "jq not found. Please manually add package dependencies to package.json:"
    echo '  "@continuous-intelligence/civ-ui": "file:./packages/ui",'
    echo '  "@continuous-intelligence/civ-hooks": "file:./packages/hooks",'
    echo '  "@continuous-intelligence/civ-utils": "file:./packages/utils",'
    echo '  "@continuous-intelligence/civ-config": "file:./packages/config"'
fi

print_status "Installing main project dependencies..."
npm install

print_status "Verifying package setup..."

# Verify packages are working
for package in "${PACKAGES[@]}"; do
    if [ -d "packages/$package/dist" ]; then
        print_success "$package package built successfully"
    else
        print_warning "$package package may not have built correctly"
    fi
done

print_success "Package setup complete! 🎉"

echo ""
echo "📋 Next Steps:"
echo "1. Copy components from src/components to packages/ui/src/components/"
echo "2. Copy hooks from src/hooks to packages/hooks/src/hooks/"
echo "3. Copy utilities from src/lib to packages/utils/src/utils/"
echo "4. Update imports in your main application"
echo "5. Test the packages locally"
echo "6. Commit changes and push to staging branch for publishing"

echo ""
echo "🔗 Useful Commands:"
echo "  npm run build:packages    # Build all packages"
echo "  npm run test:packages     # Test all packages"
echo "  npm run publish:packages  # Publish packages (via GitHub Actions)"

echo ""
echo "📚 Documentation:"
echo "  See cIV.wiki/Package-Management.md for detailed guide"