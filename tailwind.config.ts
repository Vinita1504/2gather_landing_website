import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Cornflower Blue
        primary: {
          DEFAULT: '#5054EF', // Cornflower Blue
          50: '#F0F0FE',
          100: '#E6E7FD',
          200: '#D1D3FB',
          300: '#B3B6F7',
          400: '#9398F3',
          500: '#5054EF',
          600: '#4246E6',
          700: '#3439DD',
          800: '#2A2ED4',
          900: '#1E23CB',
          foreground: '#FFFFFF',
        },
        // Secondary Colors - Electric Orange  
        secondary: {
          DEFAULT: '#F87B40', // Electric Orange
          50: '#FEF3F0',
          100: '#FDE4DE',
          200: '#FBCCC2',
          300: '#F9B19D',
          400: '#F79478',
          500: '#F87B40',
          600: '#F66F2B',
          700: '#F35C16',
          800: '#E64A00',
          900: '#BF3E00',
          foreground: '#FFFFFF',
        },
        // Tertiary Colors - Midnight Blue
        tertiary: {
          DEFAULT: '#1F2444', // Midnight Blue
          50: '#F1F2F8',
          100: '#E4E6F0',
          200: '#C8CDE0',
          300: '#ACB4D1',
          400: '#909BC1',
          500: '#1F2444',
          600: '#1A1F3A',
          700: '#151A30',
          800: '#101526',
          900: '#0B101C',
          foreground: '#FFFFFF',
        },
        // Surface Colors
        surface: {
          DEFAULT: '#FFFFFF', // White
          50: '#FFFFF0',
          100: '#FEFEF5',
          200: '#FDFDEB',
          300: '#FCFCE0',
          400: '#FBFBD6',
          500: '#585858', // Gray
          600: '#494949',
          700: '#3A3A3A',
          800: '#2B2B2B',
          900: '#1C1C1C',
          foreground: '#1A1A1A',
        },
        // Dark mode surfaces - blackish like Next.js
        'surface-dark': {
          DEFAULT: '#0A0A0A', // Very dark black/gray
          50: '#1A1A1A',
          100: '#262626', 
          200: '#303030',
          300: '#3A3A3A',
          400: '#444444',
          500: '#4E4E4E',
          600: '#585858',
          700: '#626262',
          800: '#6C6C6C',
          900: '#767676',
          foreground: '#FAFAFA', // Light gray for dark mode text
        },
        // Additional utility colors
        gray: {
          DEFAULT: '#585858',
          50: '#F7F7F7',
          100: '#EEEEEE',
          200: '#DDDDDD',
          300: '#CCCCCC',
          400: '#AAAAAA',
          500: '#585858',
          600: '#4D4D4D',
          700: '#424242',
          800: '#373737',
          900: '#2C2C2C',
        },
        // Keep existing shadcn colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      fontFamily: {
        lufga: ['var(--font-lufga)', 'sans-serif'],
        helveticaNeue: ['var(--font-helvetica-neue)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;