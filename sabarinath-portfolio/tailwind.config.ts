import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#090909', paper: '#f1efe9', acid: '#d7ff64' }, fontFamily: { display: ['Arial', 'Helvetica', 'sans-serif'] } } }, plugins: [] };
export default config;
