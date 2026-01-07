# AI Code Review Setup

## Summary

✅ **Added AI Code Review Workflow** - Uses Claude 4.5 Sonnet for automated code reviews  
❌ **Removed Wiki Update Workflow** - No wiki exists in the repository

---

## Why AI Reviewer Wasn't Triggering

The AI code review workflow **did not exist** in the `cIV` project. It was only present in the reference project.

---

## What's Been Added

### 1. AI Review Workflow (`.github/workflows/ai-review.yml`)

**Triggers on:**

- Pull requests to `development`, `staging`, `main`
- Direct pushes to `development`, `staging`, `main`

**Features:**

- Claude 4.5 Sonnet AI analysis
- Priority-based file review (security files first)
- Chunked processing (handles large PRs)
- Full file context extraction
- Structured issue reports with fixes

### 2. AI Reviewer Script (`scripts/ai-reviewer.js`)

**Reviews for:**

- 🔒 Security vulnerabilities (OWASP Top 10, SQL injection, XSS, CSRF)
- 🐛 Logic errors (race conditions, null pointers, edge cases)
- ⚡ Performance issues (re-renders, memory leaks, N+1 queries)
- 🏗️ Architecture problems (SOLID principles, maintainability)
- 📝 Type safety (TypeScript usage, proper typing)

### 3. Dependencies

Added to `package.json`:

- `@anthropic-ai/sdk` - For Claude AI integration
- `@octokit/rest` - For GitHub API interactions

---

## What's Been Removed

### ❌ `update-wiki-release.yml`

**Why removed:**

- The `cIV` repository does not have a GitHub Wiki enabled
- Workflow would fail on every release
- No wiki pages exist to update

**If you need this later:**

1. Enable Wiki in GitHub Settings
2. Create required wiki pages
3. Re-add the workflow

---

## Setup Required

### 🔑 Add Anthropic API Key

**Required for AI reviews to work:**

1. Get API key from https://console.anthropic.com/
2. Go to GitHub: **Settings → Secrets → Actions**
3. Add secret:
   - Name: `ANTHROPIC_API_KEY`
   - Value: Your API key

### 📦 Install Dependencies

```bash
npm install
```

---

## How It Works

### Pull Request Flow:

1. PR opened/updated → Workflow triggers
2. Generates diff between branches
3. Claude analyzes changes
4. Posts review as PR comment

### Push Flow:

1. Push to branch → Workflow triggers
2. Generates diff from previous commit
3. Claude analyzes changes
4. Posts review as commit comment

---

## Cost Estimate

**Claude 4.5 Sonnet Pricing:**

- Small PR (5 files): ~$0.10 - $0.20
- Medium PR (20 files): ~$0.50 - $1.00
- Large PR (50 files): ~$2.00 - $5.00

**Monthly estimate:** ~$25-$75 for 50 PRs

---

## Testing

Test locally (optional):

```bash
# Generate a diff
git diff HEAD~1 > test.diff

# Run reviewer (requires ANTHROPIC_API_KEY in .env)
node scripts/ai-reviewer.js test.diff
```

---

## Troubleshooting

**AI review not running?**

- Check `ANTHROPIC_API_KEY` is set in GitHub Secrets
- Verify workflow triggers on correct branches
- Check Actions tab for workflow logs

**No comments appearing?**

- Verify workflow has proper permissions
- Check script output in workflow logs
- Ensure `GITHUB_TOKEN` is available

---

## Next Steps

1. ✅ Add `ANTHROPIC_API_KEY` to GitHub Secrets
2. ✅ Run `npm install` to get dependencies
3. ✅ Test with a PR to see AI review in action
4. ✅ Review AI feedback and adjust as needed

---

**Created**: January 7, 2026  
**Commit**: `feat(ci): add AI code review workflow`
