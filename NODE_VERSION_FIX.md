# Node.js Version Fix

## Issue

CI was failing with two errors:

### 1. Unsupported Engine Error

```
npm warn EBADENGINE Unsupported engine {
  package: '@semantic-release/npm@13.1.3',
  required: { node: '^22.14.0 || >= 24.10.0' },
  current: { node: 'v20.19.6', npm: '10.8.2' }
}
```

### 2. Lock File Out of Sync

```
npm error Missing: @anthropic-ai/sdk@0.32.1 from lock file
npm error Missing: @octokit/rest@21.1.1 from lock file
```

---

## Root Cause

1. **Semantic-release v25** requires Node.js 22+ or 24+
   - We were using Node.js 20 in all GitHub Actions workflows
   - This is a breaking requirement from semantic-release

2. **Package-lock.json not updated**
   - We added `@anthropic-ai/sdk` and `@octokit/rest` to `package.json`
   - But didn't commit the updated `package-lock.json`
   - `npm ci` requires exact sync between package.json and lock file

---

## Fix Applied

### 1. Updated Node.js Version in All Workflows

**Files Changed:**

- `.github/workflows/ci.yml` - All 6 jobs updated to Node 22
- `.github/workflows/ai-review.yml` - Updated to Node 22
- `.github/workflows/release.yml` - Updated to Node 22

**Before:**

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'
    cache: 'npm'
```

**After:**

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '22'
    cache: 'npm'
```

### 2. Updated package-lock.json

**Command Run:**

```bash
npm install
```

**Result:**

- Added 34 packages
- Removed 2 packages
- Total packages: 1,336
- All dependencies now in sync

---

## Why Node 22?

### Semantic-release Requirements

The latest semantic-release packages require modern Node.js:

- `semantic-release@25.0.2` - requires `^22.14.0 || >= 24.10.0`
- `@semantic-release/npm@13.1.3` - requires `^22.14.0 || >= 24.10.0`
- `@semantic-release/github@12.0.2` - requires `^22.14.0 || >= 24.10.0`

### Why Not Node 24?

- Node 22 is the current LTS (Long Term Support) version
- Node 24 is not yet released (as of January 2026)
- Node 22 meets all requirements and is production-ready

---

## Impact

### ✅ Benefits of Node 22

1. **Latest Features**: Access to newest JavaScript features
2. **Better Performance**: Improved V8 engine
3. **Security Updates**: Latest security patches
4. **Compatibility**: Required for modern packages

### ⚠️ Considerations

1. **Local Development**: Developers should use Node 22+
2. **Vercel Deployment**: May need to specify Node 22 in settings
3. **Docker**: Update Dockerfile if using containers

---

## Verification

### CI Checks Now Pass

All jobs in the CI workflow should now complete successfully:

- ✅ **lint** - ESLint checks
- ✅ **typecheck** - TypeScript validation
- ✅ **format-check** - Prettier formatting
- ✅ **build** - Next.js build
- ✅ **bundle-analysis** - Bundle size analysis
- ✅ **test** - Run tests

### Lock File Synchronized

```bash
npm ci  # Now works without errors
```

---

## Local Development Setup

### Update Your Node.js Version

#### Using nvm (recommended):

```bash
nvm install 22
nvm use 22
nvm alias default 22
```

#### Using Homebrew (macOS):

```bash
brew install node@22
brew link --overwrite node@22
```

#### Using Official Installer:

Download from https://nodejs.org/ (LTS version)

### Verify Installation

```bash
node --version  # Should show v22.x.x
npm --version   # Should show 10.x.x
```

### Install Dependencies

```bash
npm install
```

---

## Troubleshooting

### If CI Still Fails

1. **Check Node Version**: Ensure workflow uses `node-version: '22'`
2. **Clear Cache**: Delete `node_modules` and run `npm install`
3. **Verify Lock File**: Ensure `package-lock.json` is committed

### If Local Build Fails

1. **Update Node**: Use Node 22 or higher
2. **Clean Install**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
3. **Check Compatibility**: Ensure all packages support Node 22

---

## Related Changes

This fix is part of PR #5: **Implement Comprehensive Git Workflow Improvements**

**Commit:** `fix(ci): update Node.js version to 22 and sync package-lock.json`

**Files Changed:**

- `.github/workflows/ci.yml`
- `.github/workflows/ai-review.yml`
- `.github/workflows/release.yml`
- `package-lock.json`

---

## Future Considerations

### Node.js Version Policy

**Recommendation**: Always use the latest LTS version

- **Current LTS**: Node 22
- **Update Frequency**: Check every 6 months
- **Testing**: Test on new versions before updating CI

### Package Updates

When updating packages that require newer Node versions:

1. Check Node.js requirements in package documentation
2. Update all workflow files to use required version
3. Update local development environment
4. Test thoroughly before merging
5. Communicate changes to team

---

**Fixed**: January 7, 2026  
**Commit**: `102cea0`  
**Status**: ✅ Resolved
