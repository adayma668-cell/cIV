# 📦 cIV Packages

This directory contains the monorepo packages for the cIV project ecosystem. Each package is independently versioned and published to GitHub Packages.

## 🏗️ Package Structure

```
packages/
├── ui/          # @continuous-intelligence/civ-ui - UI Components & Design System
├── hooks/       # @continuous-intelligence/civ-hooks - Custom React Hooks
├── utils/       # @continuous-intelligence/civ-utils - Utility Functions
└── config/      # @continuous-intelligence/civ-config - Shared Configurations
```

## 📋 Available Packages

| Package                                              | Version                                                                  | Description                                        | Size   |
| ---------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------- | ------ |
| **[@continuous-intelligence/civ-ui](./ui/)**         | ![npm](https://img.shields.io/npm/v/@continuous-intelligence/civ-ui)     | Complete design system with reusable UI components | ~150KB |
| **[@continuous-intelligence/civ-hooks](./hooks/)**   | ![npm](https://img.shields.io/npm/v/@continuous-intelligence/civ-hooks)  | Custom React hooks for animations and interactions | ~8KB   |
| **[@continuous-intelligence/civ-utils](./utils/)**   | ![npm](https://img.shields.io/npm/v/@continuous-intelligence/civ-utils)  | Common utility functions and helpers               | ~1KB   |
| **[@continuous-intelligence/civ-config](./config/)** | ![npm](https://img.shields.io/npm/v/@continuous-intelligence/civ-config) | Shared configurations and settings                 | ~2KB   |

## 🚀 Quick Start

### Installation

```bash
# Install all packages
npm install @continuous-intelligence/civ-ui @continuous-intelligence/civ-hooks @continuous-intelligence/civ-utils @continuous-intelligence/civ-config

# Or install individually
npm install @continuous-intelligence/civ-ui
```

### Authentication

```bash
# Configure npm for GitHub Packages
npm config set @continuous-intelligence:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken YOUR_GITHUB_TOKEN
```

### Usage Example

```typescript
import { Button, HeroSection } from '@continuous-intelligence/civ-ui';
import { useGSAPHeader } from '@continuous-intelligence/civ-hooks';
import { cn } from '@continuous-intelligence/civ-utils';
import { brandConfig } from '@continuous-intelligence/civ-config';

function App() {
  const { headerRef } = useGSAPHeader(60);

  return (
    <div className={cn('app', 'min-h-screen')} style={{ color: brandConfig.colors.primary }}>
      <header ref={headerRef}>
        <HeroSection title="Welcome" />
      </header>
      <main>
        <Button variant="primary">Get Started</Button>
      </main>
    </div>
  );
}
```

## 🛠️ Development

### Building All Packages

```bash
# From project root
npm run build:packages
```

### Building Individual Package

```bash
# Navigate to package directory
cd packages/ui
npm run build
```

### Testing Packages

```bash
# Run tests for all packages
npm run test:packages

# Test individual package
cd packages/ui
npm test
```

### Local Development

```bash
# Link package for local development
cd packages/ui
npm run build
npm link

# In your test project
npm link @continuous-intelligence/civ-ui
```

## 📦 Publishing

Packages are automatically published from the `staging` branch when changes are detected in the `packages/` directory.

### Automatic Publishing

1. Merge changes to `staging` branch
2. GitHub Actions runs quality checks
3. Packages are built and published
4. Git tags are created for releases

### Manual Publishing

1. Go to GitHub Actions → "📦 Publish Packages"
2. Click "Run workflow"
3. Select package and version type
4. Monitor the publishing process

## 📚 Documentation

For comprehensive documentation, see:

- **[Package Management Guide](../cIV.wiki/Package-Management.md)** - Complete guide to using and managing packages
- **[Architecture Overview](../cIV.wiki/Architecture.md)** - Technical architecture details
- **[Development Workflow](../cIV.wiki/Git-Workflow.md)** - Git workflow and branching strategy

## 🔧 Package Development Guidelines

### Adding New Components

1. **Develop in main project first**
2. **Test thoroughly**
3. **Extract to appropriate package**
4. **Update exports**
5. **Test package build**
6. **Update documentation**
7. **Publish via staging branch**

### Version Management

- **Patch**: Bug fixes, small improvements
- **Minor**: New features, backward compatible
- **Major**: Breaking changes
- **Prerelease**: Alpha/beta versions

### Quality Standards

- ✅ **TypeScript**: Full type safety
- ✅ **ESLint**: Code quality standards
- ✅ **Tests**: Unit and integration tests
- ✅ **Documentation**: README and examples
- ✅ **Tree Shaking**: ES modules support
- ✅ **Bundle Size**: Optimized for performance

## 🚨 Troubleshooting

### Common Issues

**Authentication Error (401)**:

```bash
npm config set //npm.pkg.github.com/:_authToken YOUR_TOKEN
```

**Package Not Found (404)**:

```bash
npm view @continuous-intelligence/civ-ui --registry=https://npm.pkg.github.com
```

**Build Errors**:

```bash
cd packages/[package-name]
npm run clean
npm run build
```

### Debug Commands

```bash
# Check configuration
npm config list

# Verify package
npm ls @continuous-intelligence/civ-ui

# Clear cache
npm cache clean --force
```

## 📞 Support

For issues, questions, or contributions:

1. **Check the [Package Management Guide](../cIV.wiki/Package-Management.md)**
2. **Search [existing issues](https://github.com/continuous-intelligence/cIV/issues)**
3. **Create a [new issue](https://github.com/continuous-intelligence/cIV/issues/new)**

---

**🏢 Maintained by**: Continuous Intelligence Development Team  
**📄 License**: Proprietary - All rights reserved
