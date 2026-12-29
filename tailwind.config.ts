import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FCF9F2',
        creamSoft: '#F6EFE3',
        coral: '#F06449',
        coralDark: '#D95136',
        blush: '#FFF0EC',
        espresso: '#352B27',
        mocha: '#6E5F58',
        eco: '#2F6F4E',
        ecoSoft: '#EAF4EE'
      }
    }
  },
  plugins: []
};

export default config;
