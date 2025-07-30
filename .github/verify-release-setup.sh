#!/bin/bash

# Release Management Setup Verification Script
# This script verifies that all components of the release management system are properly configured

echo "🔍 Verifying cIV Release Management Setup..."
echo "================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Helper function for checks
check_item() {
    local description="$1"
    local command="$2"
    
    echo -n "  $description... "
    
    if eval "$command" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ PASS${NC}"
        ((PASSED++))
    else
        echo -e "${RED}❌ FAIL${NC}"
        ((FAILED++))
    fi
}

echo -e "${BLUE}📦 Package Configuration${NC}"
check_item "semantic-release dependency installed" "grep -q 'semantic-release' package.json"
check_item "commitlint dependencies installed" "grep -q '@commitlint/cli' package.json"
check_item "Release configuration in package.json" "grep -q '\"release\"' package.json"
check_item "Test script configured" "grep -q '\"test\"' package.json"

echo ""
echo -e "${BLUE}⚙️ Configuration Files${NC}"
check_item "commitlint.config.js exists" "test -f commitlint.config.js"
check_item "Release workflow exists" "test -f .github/workflows/release.yml"
check_item "Commit lint workflow exists" "test -f .github/workflows/commit-lint.yml"
check_item "Wiki update workflow exists" "test -f .github/workflows/update-wiki-release.yml"

echo ""
echo -e "${BLUE}📚 Wiki Documentation${NC}"
check_item "Release Management wiki page exists" "test -f ../cIV.wiki/Release-Management.md"
check_item "Release Setup Instructions exist" "test -f ../cIV.wiki/Release-Setup-Instructions.md"
check_item "Release History page exists" "test -f ../cIV.wiki/Release-History.md"
check_item "Sidebar includes release management" "grep -q 'Release Management' ../cIV.wiki/_Sidebar.md"

echo ""
echo -e "${BLUE}🔧 Tools & Dependencies${NC}"
check_item "Node.js is available" "command -v node"
check_item "npm is available" "command -v npm"
check_item "Git is configured" "git config user.name && git config user.email"
check_item "commitlint can be executed" "npx commitlint --version"

echo ""
echo -e "${BLUE}✅ Commit Message Validation${NC}"
# Test valid commit message
if echo "feat: test commit message validation" | npx commitlint >/dev/null 2>&1; then
    echo -e "  Valid conventional commit... ${GREEN}✅ PASS${NC}"
    ((PASSED++))
else
    echo -e "  Valid conventional commit... ${RED}❌ FAIL${NC}"
    ((FAILED++))
fi

# Test invalid commit message
if echo "invalid commit message" | npx commitlint >/dev/null 2>&1; then
    echo -e "  Invalid commit rejected... ${RED}❌ FAIL${NC}"
    ((FAILED++))
else
    echo -e "  Invalid commit rejected... ${GREEN}✅ PASS${NC}"
    ((PASSED++))
fi

echo ""
echo -e "${BLUE}🚀 Git Hooks Setup${NC}"
check_item "Git hooks setup script exists" "test -f .github/setup-git-hooks.sh"
check_item "Setup script is executable" "test -x .github/setup-git-hooks.sh"

echo ""
echo "================================================"
echo -e "${BLUE}📊 Verification Summary${NC}"
echo "================================================"

TOTAL=$((PASSED + FAILED))
echo "Total checks: $TOTAL"
echo -e "Passed: ${GREEN}$PASSED${NC}"
echo -e "Failed: ${RED}$FAILED${NC}"

if [ $FAILED -eq 0 ]; then
    echo ""
    echo -e "${GREEN}🎉 All checks passed! Your release management system is ready.${NC}"
    echo ""
    echo -e "${YELLOW}Next Steps:${NC}"
    echo "1. Configure branch protection rules in GitHub"
    echo "2. Set up local git hooks: bash .github/setup-git-hooks.sh"
    echo "3. Create a test release: git commit -m 'feat: test release system'"
    echo "4. Push to main branch and watch the automation work!"
    echo ""
    exit 0
else
    echo ""
    echo -e "${RED}❌ Some checks failed. Please review the configuration.${NC}"
    echo ""
    echo -e "${YELLOW}Common fixes:${NC}"
    echo "• Run: npm install"
    echo "• Ensure all files are in the correct locations"
    echo "• Check that the cIV.wiki directory exists"
    echo "• Verify git configuration: git config --global user.name 'Your Name'"
    echo ""
    echo -e "${BLUE}For detailed setup instructions, see:${NC}"
    echo "• cIV.wiki/Release-Setup-Instructions.md"
    echo "• cIV.wiki/Release-Management.md"
    echo ""
    exit 1
fi 