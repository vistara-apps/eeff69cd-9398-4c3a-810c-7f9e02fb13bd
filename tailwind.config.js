/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 36%, 7%)',
        accent: 'hsl(30, 90%, 55%)',
        primary: 'hsl(210, 70%, 50%)',
        surface: 'hsl(210, 36%, 11%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(210, 5%, 70%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      boxShadow: {
        card: '0 6px 16px hsla(0, 0%, 0%, 0.2)',
        modal: '0 8px 32px hsla(0, 0%, 0%, 0.3)',
      },
      spacing: {
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
