/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Filipino heritage-inspired colors
        terracotta: {
          50: '#fef6f3',
          100: '#fde9e1',
          200: '#fbd0c3',
          300: '#f7ae9a',
          400: '#f28266',
          500: '#e8603e',
          600: '#d54521',
          700: '#b23718',
          800: '#933118',
          900: '#7a2d1a',
        },
        ochre: {
          50: '#fef9ee',
          100: '#fdf0d7',
          200: '#fadea9',
          300: '#f6c676',
          400: '#f2a541',
          500: '#ef8a1f',
          600: '#e06a14',
          700: '#ba4d13',
          800: '#943d16',
          900: '#783415',
        },
        earth: {
          50: '#f7f6f4',
          100: '#ede9e4',
          200: '#dcd2c8',
          300: '#c4b5a5',
          400: '#ab9683',
          500: '#9a8169',
          600: '#8d715d',
          700: '#755d4e',
          800: '#614e43',
          900: '#504138',
        },
        forestGreen: {
          50: '#f2f8f3',
          100: '#e0ede2',
          200: '#c3dcc7',
          300: '#99c2a0',
          400: '#6ba074',
          500: '#4a8455',
          600: '#376941',
          700: '#2d5335',
          800: '#26432c',
          900: '#203725',
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Lora', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};