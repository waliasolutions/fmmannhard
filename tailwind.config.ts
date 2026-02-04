import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/lib/**/*.{ts,tsx}'
  ],
  theme: {
    screens: {
      mobile: '360px',
      tablet: '768px',
      'tablet-lg': '1024px',
      desktop: '1280px'
    },
    extend: {
      colors: {
        brand: {
          primary: '#0B0B0B',
          secondary: '#FFFFFF',
          accent: '#B48A5A',
          muted: '#F4F2EF',
          surface: '#F9F7F4',
          border: '#E2DED8'
        },
        text: {
          primary: '#111111',
          secondary: '#4A4A4A',
          inverted: '#FFFFFF'
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      },
      spacing: {
        'section-y': '5rem'
      },
      borderRadius: {
        xl: '1.5rem'
      }
    }
  },
  plugins: []
};

export default config;
