#!/bin/bash

# Git Hooks Setup Script for cIV Project
# This script configures local git hooks for commit message validation

echo "🔧 Setting up Git hooks for cIV project..."

# Create git hooks directory if it doesn't exist
mkdir -p .git/hooks

# Create commit-msg hook for local validation
cat > .git/hooks/commit-msg << 'EOF'
#!/bin/bash

# Commit message validation using commitlint
# This runs locally before commits are created

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🔍 Validating commit message...${NC}"

# Check if commitlint is available
if ! command -v npx &> /dev/null; then
    echo -e "${YELLOW}⚠️  npx not found. Skipping commit message validation.${NC}"
    exit 0
fi

# Run commitlint on the commit message
if npx commitlint --edit "$1" > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Commit message is valid!${NC}"
    exit 0
else
    echo -e "${RED}❌ Commit message validation failed!${NC}"
    echo ""
    echo -e "${YELLOW}Your commit message must follow the Conventional Commits standard:${NC}"
    echo ""
    echo "Format: <type>[optional scope]: <description>"
    echo ""
    echo "Valid types:"
    echo "  • feat:     New features"
    echo "  • fix:      Bug fixes"
    echo "  • docs:     Documentation only changes"
    echo "  • style:    Code style changes (formatting, etc.)"
    echo "  • refactor: Code refactoring"
    echo "  • perf:     Performance improvements"
    echo "  • test:     Adding or correcting tests"
    echo "  • chore:    Other changes (build, config, etc.)"
    echo ""
    echo "Examples:"
    echo "  • feat: add user authentication"
    echo "  • fix: resolve mobile menu issue"
    echo "  • docs: update API documentation"
    echo ""
    echo "For more details, see: https://www.conventionalcommits.org/"
    echo ""
    exit 1
fi
EOF

# Make the hook executable
chmod +x .git/hooks/commit-msg

# Create prepare-commit-msg hook for helpful templates
cat > .git/hooks/prepare-commit-msg << 'EOF'
#!/bin/bash

# Prepare commit message with helpful template
# This provides a template for conventional commits

COMMIT_MSG_FILE=$1
COMMIT_SOURCE=$2

# Only add template for new commits (not amend, merge, etc.)
if [ -z "$COMMIT_SOURCE" ]; then
    # Check if the commit message is empty or just whitespace
    if [ ! -s "$COMMIT_MSG_FILE" ] || ! grep -q '[^[:space:]]' "$COMMIT_MSG_FILE"; then
        cat > "$COMMIT_MSG_FILE" << 'TEMPLATE'
# <type>[optional scope]: <description>
#
# [optional body]
#
# [optional footer(s)]
#
# Types:
#   feat:     A new feature
#   fix:      A bug fix
#   docs:     Documentation only changes
#   style:    Changes that do not affect the meaning of the code
#   refactor: A code change that neither fixes a bug nor adds a feature
#   perf:     A code change that improves performance
#   test:     Adding missing tests or correcting existing tests
#   chore:    Other changes that don't modify src or test files
#   ci:       Changes to CI configuration files and scripts
#   build:    Changes that affect the build system or external dependencies
#   revert:   Reverts a previous commit
#
# Examples:
#   feat: add user authentication system
#   fix: resolve mobile menu closing issue
#   docs: update API documentation
#   style: fix code formatting in header component
#   refactor: simplify user validation logic
#
# Breaking changes: Add ! after type or BREAKING CHANGE: in footer
#   feat!: remove deprecated API endpoints
#   BREAKING CHANGE: The /v1/users endpoint has been removed.

TEMPLATE
    fi
fi
EOF

# Make the hook executable
chmod +x .git/hooks/prepare-commit-msg

echo -e "${GREEN}✅ Git hooks have been set up successfully!${NC}"
echo ""
echo "The following hooks are now active:"
echo "  • commit-msg: Validates commit messages using commitlint"
echo "  • prepare-commit-msg: Provides helpful commit message template"
echo ""
echo "To test the setup, try making a commit with an invalid message:"
echo "  git commit --allow-empty -m 'invalid message'"
echo ""
echo "Then try with a valid conventional commit:"
echo "  git commit --allow-empty -m 'feat: test commit message validation'"
echo ""
EOF

# Make the setup script executable
chmod +x .github/setup-git-hooks.sh

echo "✅ Git hooks setup script created successfully!"
echo ""
echo "To set up git hooks on your local machine, run:"
echo "  bash .github/setup-git-hooks.sh" 