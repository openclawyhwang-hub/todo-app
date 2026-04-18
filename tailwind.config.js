/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3525cd',
          container: '#4f46e5',
          fixed: '#e2dfff',
          fixedDim: '#c3c0ff',
        },
        secondary: {
          DEFAULT: '#006c49',
          container: '#6cf8bb',
          fixed: '#6ffbbe',
          fixedDim: '#4edea3',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
        },
        tertiary: {
          DEFAULT: '#7e3000',
          container: '#a44100',
        },
        outline: {
          DEFAULT: '#777587',
          variant: '#c7c4d8',
        },
        surface: {
          DEFAULT: '#f7f9fb',
          bright: '#f7f9fb',
          dim: '#d8dadc',
          container: {
            low: '#f2f4f6',
            high: '#e6e8ea',
            highest: '#e0e3e5',
            lowest: '#ffffff',
          },
        },
        onSurface: {
          DEFAULT: '#191c1e',
          variant: '#464555',
        },
        border: '#c7c4d826',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['3.5rem', { letterSpacing: '-0.02em', fontWeight: '800' }],
        'headline-md': ['1.75rem', { letterSpacing: '-0.01em', fontWeight: '700' }],
        'title-md': ['1.125rem', { fontWeight: '600' }],
        'body-md': ['0.875rem', { fontWeight: '400' }],
        'label-md': ['0.75rem', { fontWeight: '600', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      backdropBlur: {
        'glass': '24px',
        'drawer': '32px',
      },
      boxShadow: {
        'ambient': '0px 20px 40px rgba(25, 28, 30, 0.04)',
        'ambient-lg': '0px 32px 64px rgba(25, 28, 30, 0.06)',
      },
    },
  },
  plugins: [],
}
