const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // --- BASE COLORS (Background, Text, Border) ---
        // Deep Charcoal Background (#101010)
        background: 'hsl(0 0% 6%)', 
        // White Text (#FFFFFF)
        foreground: 'hsl(0 0% 100%)', 
        // Divider/Line Gray (#252525)
        border: 'hsl(0 0% 14%)',
        input: 'hsl(0 0% 14%)',
        ring: 'hsl(0 0% 14%)',

        // --- ACCENT & INTERACTIVE COLORS ---
        // Vibrant Green (#00CC44) from the FAB/Contribution Graph
        primary: {
          DEFAULT: 'hsl(140 100% 40%)',
          foreground: 'hsl(0 0% 100%)', // White text on Green
        },
        // Medium Green (#009933) - can be used as a secondary shade
        secondary: {
          DEFAULT: 'hsl(140 100% 30%)',
          foreground: 'hsl(0 0% 100%)',
        },
        // Destructive color is typically red, we'll keep a standard dark mode red.
        destructive: {
          DEFAULT: 'hsl(0 63.2% 38.3%)',
          foreground: 'hsl(0 0% 100%)',
        },
        // Tech Chip Blue (#007AFF)
        accent: {
          DEFAULT: 'hsl(214 100% 48%)',
          foreground: 'hsl(0 0% 100%)',
        },
        
        // --- UI/CARD COLORS ---
        // Secondary Text/Muted Foreground (#B0B0B0)
        muted: {
          DEFAULT: 'hsl(0 0% 14%)', // Using border/input color for muted background
          foreground: 'hsl(0 0% 69%)', 
        },
        // Card/Popover Background (#1A1A1A)
        card: {
          DEFAULT: 'hsl(0 0% 10%)',
          foreground: 'hsl(0 0% 100%)',
        },
        popover: {
          DEFAULT: 'hsl(0 0% 10%)',
          foreground: 'hsl(0 0% 100%)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [require('tailwindcss-animate')],
};