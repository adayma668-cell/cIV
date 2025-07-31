import { brandConfig } from './brand';

export const tailwindConfig = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: brandConfig.colors.primary,
          hover: brandConfig.colors.primaryHover,
          active: brandConfig.colors.primaryActive,
        },
        secondary: brandConfig.colors.secondary,
        accent: brandConfig.colors.accent,
      },
      fontFamily: {
        sans: brandConfig.fonts.sans,
        mono: brandConfig.fonts.mono,
      },
      spacing: {
        xs: brandConfig.spacing.xs,
        sm: brandConfig.spacing.sm,
        md: brandConfig.spacing.md,
        lg: brandConfig.spacing.lg,
        xl: brandConfig.spacing.xl,
      },
    },
  },
  plugins: [],
};
