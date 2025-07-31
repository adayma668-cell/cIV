# @continuous-intelligence/civ-ui

> Complete design system with reusable UI components for Continuous Intelligence products

[![npm version](https://img.shields.io/npm/v/@continuous-intelligence/civ-ui)](https://github.com/continuous-intelligence/cIV/packages/ui)
[![License](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)

## 📦 Installation

```bash
npm install @continuous-intelligence/civ-ui
```

### Authentication

This is a private package. Configure npm for GitHub Packages:

```bash
npm config set @continuous-intelligence:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken YOUR_GITHUB_TOKEN
```

## 🎨 Components

### Base UI Components

- **`Button`** - Versatile button component with multiple variants
- **`Card`** - Container component with header, content, and footer
- **`CustomCursor`** - Custom cursor effects and animations
- **`ParticleTextEffect`** - Animated particle text effects

### Layout Components

- **`AnnouncementBar`** - Top announcement banner
- **`SplashScreen`** - Loading and welcome screens

### Feature Components

- **`HeroSection`** - Hero sections with CTAs
- **`TestimonialSection`** - Customer testimonials and reviews
- **`ServicesSection`** - Service offerings display
- **`ProcessComparisonSection`** - Before/after comparisons
- **`HowToGetStartedSection`** - Onboarding guides
- **`FAQSection`** - Frequently asked questions
- **`FeaturedBlogSection`** - Blog post highlights
- **`Footer`** - Website footer with links
- **`Header`** - Navigation header with menu

## 🚀 Usage

### Basic Example

```typescript
import { Button, Card, HeroSection } from '@continuous-intelligence/civ-ui';

function App() {
  return (
    <div>
      <HeroSection
        title="Welcome to Our Product"
        subtitle="Build amazing things with our components"
      />

      <Card>
        <Card.Header>
          <Card.Title>Get Started</Card.Title>
        </Card.Header>
        <Card.Content>
          <p>Ready to begin your journey?</p>
        </Card.Content>
        <Card.Footer>
          <Button variant="primary">Start Now</Button>
        </Card.Footer>
      </Card>
    </div>
  );
}
```

### Button Component

```typescript
import { Button } from '@continuous-intelligence/civ-ui';

// Variants
<Button variant="default">Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">🔥</Button>

// As child component
<Button asChild>
  <a href="/link">Link Button</a>
</Button>
```

### Card Component

```typescript
import { Card } from '@continuous-intelligence/civ-ui';

<Card>
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
    <Card.Description>Card description goes here</Card.Description>
  </Card.Header>
  <Card.Content>
    <p>Main card content</p>
  </Card.Content>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

### Hero Section

```typescript
import { HeroSection } from '@continuous-intelligence/civ-ui';

<HeroSection
  title="Transform Your Business"
  subtitle="With cutting-edge validation technology"
  ctaText="Get Started"
  onCtaClick={() => console.log('CTA clicked')}
  backgroundImage="/hero-bg.jpg"
/>
```

## 🎨 Styling

### CSS Variables

The package includes CSS custom properties for theming:

```css
:root {
  --color-primary: #06c285;
  --color-primary-hover: #05a670;
  --color-primary-active: #048e5f;
  --color-secondary: #ffffff;
  --color-accent: #f8fafc;
}
```

### Tailwind CSS Integration

Components are built with Tailwind CSS. Include the package styles:

```typescript
// In your main CSS or app entry point
import '@continuous-intelligence/civ-ui/styles';
```

### Custom Styling

Override component styles using CSS classes:

```typescript
<Button className="bg-purple-500 hover:bg-purple-600">
  Custom Styled Button
</Button>
```

## 🔧 TypeScript Support

Full TypeScript support with exported types:

```typescript
import { ButtonProps, CardProps } from '@continuous-intelligence/civ-ui';

interface MyComponentProps {
  button: ButtonProps;
  card: CardProps;
}
```

## 📱 Responsive Design

All components are mobile-first and fully responsive:

```typescript
// Components automatically adapt to screen sizes
<HeroSection
  title="Mobile-First Design"
  // Automatically responsive across all devices
/>
```

## ♿ Accessibility

Components follow WCAG guidelines:

- Proper ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Color contrast compliance

## 🧪 Testing

Test your components with our testing utilities:

```typescript
import { render, screen } from '@testing-library/react';
import { Button } from '@continuous-intelligence/civ-ui';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
});
```

## 📦 Bundle Size

Optimized for tree shaking:

```typescript
// Import only what you need
import { Button } from '@continuous-intelligence/civ-ui';

// Tree shaking automatically removes unused components
```

**Package Sizes**:

- Full package: ~150KB
- Individual components: ~5-15KB each
- Gzipped: ~40KB

## 🔄 Updates

### Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history.

### Migration Guides

#### v1.x to v2.x

```typescript
// Old (v1.x)
import { Button } from '@continuous-intelligence/civ-ui/Button';

// New (v2.x)
import { Button } from '@continuous-intelligence/civ-ui';
```

## 🤝 Contributing

1. **Development**: Make changes in the main cIV project
2. **Testing**: Test thoroughly in development environment
3. **Extraction**: Copy components to this package
4. **Building**: Run `npm run build` to verify
5. **Publishing**: Merge to staging branch for automatic publishing

## 🐛 Issues & Support

- **Issues**: [GitHub Issues](https://github.com/continuous-intelligence/cIV/issues)
- **Documentation**: [Package Management Guide](../../cIV.wiki/Package-Management.md)
- **Discussions**: [GitHub Discussions](https://github.com/continuous-intelligence/cIV/discussions)

## 📄 License

Proprietary - All rights reserved by Continuous Intelligence

---

**🏢 Maintained by**: Continuous Intelligence Development Team
