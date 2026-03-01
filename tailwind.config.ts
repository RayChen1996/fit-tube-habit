import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b1f1a',
        card: '#123129',
        accent: '#1cff9b'
      }
    }
  },
  plugins: []
};

export default config;
