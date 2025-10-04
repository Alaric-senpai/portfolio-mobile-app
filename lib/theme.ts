import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';
 
// HSL values matching the dark mode UI image colors
const DARK_MODE_UI_COLORS = {
  // Deep Charcoal Background (#101010)
  BACKGROUND: '0 0% 6%',
  // White Text (#FFFFFF)
  FOREGROUND: '0 0% 100%',
  // Divider/Line Gray (#252525)
  BORDER_INPUT: '0 0% 14%',
  // Secondary Background/Card (#1A1A1A)
  CARD_POPOVER: '0 0% 10%',
  // Secondary Text/Muted Foreground (#B0B0B0)
  MUTED_FOREGROUND: '0 0% 69%',
  // Vibrant Green Accent (#00CC44)
  PRIMARY_ACCENT: '140 100% 40%', 
  // Medium Green Secondary (#009933) - as a secondary color
  SECONDARY_ACCENT: '140 100% 30%', 
  // Tech Chip Blue Accent (#007AFF) - used as the general 'accent'
  GENERAL_ACCENT: '214 100% 48%', 
};


export const THEME = {
  light: {
    // Existing Light Theme (retained for contrast)
    background: 'hsl(0 0% 100%)',
    foreground: 'hsl(0 0% 3.9%)',
    card: 'hsl(0 0% 100%)',
    cardForeground: 'hsl(0 0% 3.9%)',
    popover: 'hsl(0 0% 100%)',
    popoverForeground: 'hsl(0 0% 3.9%)',
    primary: 'hsl(0 0% 9%)',
    primaryForeground: 'hsl(0 0% 98%)',
    secondary: 'hsl(0 0% 96.1%)',
    secondaryForeground: 'hsl(0 0% 9%)',
    muted: 'hsl(0 0% 96.1%)',
    mutedForeground: 'hsl(0 0% 45.1%)',
    accent: 'hsl(0 0% 96.1%)',
    accentForeground: 'hsl(0 0% 9%)',
    destructive: 'hsl(0 84.2% 60.2%)',
    border: 'hsl(0 0% 89.8%)',
    input: 'hsl(0 0% 89.8%)',
    ring: 'hsl(0 0% 63%)',
    radius: '0.625rem',
    chart1: 'hsl(12 76% 61%)',
    chart2: 'hsl(173 58% 39%)',
    chart3: 'hsl(197 37% 24%)',
    chart4: 'hsl(43 74% 66%)',
    chart5: 'hsl(27 87% 67%)',
  },
  dark: {
    // --- MODIFIED DARK THEME matching the Tailwind Config and UI Image ---
    background: `hsl(${DARK_MODE_UI_COLORS.BACKGROUND})`,       // Deep Charcoal
    foreground: `hsl(${DARK_MODE_UI_COLORS.FOREGROUND})`,       // White Text
    
    // Card and Popover are the slightly lighter background color
    card: `hsl(${DARK_MODE_UI_COLORS.CARD_POPOVER})`,           
    cardForeground: `hsl(${DARK_MODE_UI_COLORS.FOREGROUND})`,
    popover: `hsl(${DARK_MODE_UI_COLORS.CARD_POPOVER})`,
    popoverForeground: `hsl(${DARK_MODE_UI_COLORS.FOREGROUND})`,
    
    // Primary is the Vibrant Green accent
    primary: `hsl(${DARK_MODE_UI_COLORS.PRIMARY_ACCENT})`,
    primaryForeground: `hsl(${DARK_MODE_UI_COLORS.FOREGROUND})`, // White text on Green
    
    // Secondary is the Medium Green or general dark gray
    secondary: `hsl(${DARK_MODE_UI_COLORS.SECONDARY_ACCENT})`, 
    secondaryForeground: `hsl(${DARK_MODE_UI_COLORS.FOREGROUND})`, 
    
    // Muted is a neutral dark background, mutedForeground is light gray text
    muted: `hsl(${DARK_MODE_UI_COLORS.BORDER_INPUT})`,
    mutedForeground: `hsl(${DARK_MODE_UI_COLORS.MUTED_FOREGROUND})`,
    
    // Accent is the Tech Chip Blue, or you could use Primary Green here
    accent: `hsl(${DARK_MODE_UI_COLORS.GENERAL_ACCENT})`, 
    accentForeground: `hsl(${DARK_MODE_UI_COLORS.FOREGROUND})`,
    
    // Border and Input are the Divider Gray
    destructive: 'hsl(0 70.9% 59.4%)', // Retained a standard red for destructive
    border: `hsl(${DARK_MODE_UI_COLORS.BORDER_INPUT})`,
    input: `hsl(${DARK_MODE_UI_COLORS.BORDER_INPUT})`,
    ring: `hsl(${DARK_MODE_UI_COLORS.MUTED_FOREGROUND})`,      // Using muted-foreground for ring/focus
    radius: '0.625rem',
    
    // Chart colors retained as they are not defined by the UI image
    chart1: 'hsl(220 70% 50%)',
    chart2: 'hsl(160 60% 45%)',
    chart3: 'hsl(30 80% 55%)',
    chart4: 'hsl(280 65% 60%)',
    chart5: 'hsl(340 75% 55%)',
  },
};
 
export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foreground,
    },
  },
};