#!/bin/bash

# Define colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Generating Branch Protection Configuration Script for cIV...${NC}"

cat > setup-branch-protection.sh << 'EOF'
#!/bin/bash

# Configuration for Branch Protection - cIV Project
REPO_OWNER="continuous-intelligence"
REPO_NAME="cIV"
BRANCHES=("main" "staging" "development")

echo "Setting up branch protection for $REPO_OWNER/$REPO_NAME"

for BRANCH in "${BRANCHES[@]}"; do
  echo "Configuring protection for branch: $BRANCH"
  
  # Using GitHub CLI to api call
  # This JSON configuration enforces:
  # 1. Required Pull Requests (at least 1 approval for main/staging)
  # 2. Status Checks (Lint, Build, Test, Git Flow Validation)
  # 3. Enforce Admins (admins must follow rules too)
  # 4. Linear History (clean git history)
  # 5. Git Flow Validation (proper branch flow enforcement)
  
  gh api -X PUT "repos/$REPO_OWNER/$REPO_NAME/branches/$BRANCH/protection" \
    -f required_status_checks[strict]=true \
    -f required_status_checks[contexts][]="Lint" \
    -f required_status_checks[contexts][]="TypeScript Check" \
    -f required_status_checks[contexts][]="Build" \
    -f required_status_checks[contexts][]="Test" \
    -f required_status_checks[contexts][]="Git Flow Validation" \
    -f enforce_admins=true \
    -f required_pull_request_reviews[dismiss_stale_reviews]=true \
    -f required_pull_request_reviews[require_code_owner_reviews]=true \
    -f required_pull_request_reviews[required_approving_review_count]=1 \
    -f restrictions=null \
    -f required_linear_history=true \
    -f allow_force_pushes=false \
    -f allow_deletions=false
    
  echo "✅ Protection rules applied to $BRANCH"
done

echo "🎉 Branch protection setup complete!"
EOF

chmod +x setup-branch-protection.sh
echo -e "${GREEN}Script 'setup-branch-protection.sh' created.${NC}"
echo -e "Run it with: ./setup-branch-protection.sh"

