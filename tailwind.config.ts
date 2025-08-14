import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    {
      // Tambahkan optional /opacity
      pattern: /(bg|text|border)-(emerald|amber|purple|blue|green|yellow|teal)-(50|100|200|300|400|500|600|700|800|900)(\/[0-9]{1,3})?/,
    }
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
export default config