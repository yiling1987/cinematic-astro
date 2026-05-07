/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        'background-secondary': '#111111',
        'background-tertiary': '#1a1a1a',
        border: '#262626',
        foreground: '#fafafa',
        'text-primary': '#fafafa',
        'text-secondary': '#a1a1a1',
        'text-muted': '#666666',
        accent: '#e11d48',
        'accent-hover': '#f43f5e',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '100%',
            color: '#a1a1a1',
            a: {
              color: '#e11d48',
            },
            'h1, h2, h3, h4': {
              color: '#fafafa',
            },
          },
        },
      },
    },
  },
  plugins: [],
};
