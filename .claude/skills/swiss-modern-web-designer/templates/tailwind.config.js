/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,html}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        swiss: {
          black: '#000000',
          ink: '#1a1a1a',
          charcoal: '#404040',
          stone: '#6b7280',
          silver: '#d1d5db',
          mist: '#f3f4f6',
          snow: '#f9fafb',
          white: '#ffffff',
          accent: {
            DEFAULT: '#0066ff',
            hover: '#0052cc',
            light: 'rgba(0, 102, 255, 0.06)',
          },
          danger: {
            DEFAULT: '#dc2626',
            light: 'rgba(220, 38, 38, 0.06)',
          },
          success: {
            DEFAULT: '#16a34a',
            light: 'rgba(22, 163, 74, 0.06)',
          },
          warning: {
            DEFAULT: '#ca8a04',
            light: 'rgba(202, 138, 4, 0.06)',
          },
        },
      },
      fontFamily: {
        swiss: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'swiss-xs': ['0.75rem', { lineHeight: '1.4' }],
        'swiss-sm': ['0.875rem', { lineHeight: '1.5' }],
        'swiss-base': ['1rem', { lineHeight: '1.6' }],
        'swiss-lg': ['1.125rem', { lineHeight: '1.65' }],
        'swiss-xl': ['1.333rem', { lineHeight: '1.3' }],
        'swiss-2xl': ['1.777rem', { lineHeight: '1.2' }],
        'swiss-3xl': ['2.369rem', { lineHeight: '1.15' }],
        'swiss-4xl': ['3.157rem', { lineHeight: '1.1' }],
        'swiss-5xl': ['4.209rem', { lineHeight: '1.05' }],
      },
      spacing: {
        'swiss-gutter': '1.5rem',
        'swiss-margin': '2rem',
        'swiss-section': '6rem',
      },
      maxWidth: {
        'swiss': '1200px',
        'swiss-reading': '65ch',
      },
      borderRadius: {
        'swiss-sm': '4px',
        'swiss-md': '6px',
        'swiss-lg': '8px',
        'swiss-xl': '12px',
      },
      boxShadow: {
        'swiss-xs': '0 1px 2px rgba(0,0,0,0.03)',
        'swiss-sm': '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
        'swiss-md': '0 4px 6px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.02)',
        'swiss-lg': '0 10px 15px rgba(0,0,0,0.04), 0 4px 6px rgba(0,0,0,0.02)',
      },
      transitionTimingFunction: {
        'swiss': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      transitionDuration: {
        'swiss-fast': '100ms',
        'swiss-normal': '150ms',
        'swiss-slow': '300ms',
      },
      letterSpacing: {
        'swiss-tight': '-0.025em',
        'swiss-snug': '-0.015em',
        'swiss-wide': '0.06em',
      },
    },
  },
  plugins: [],
};
