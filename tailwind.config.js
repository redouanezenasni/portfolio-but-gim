/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nuit: { DEFAULT: '#14263D', 700: '#1E3652', 500: '#3A5170', 300: '#7C8DA3' },
        cyan: { DEFAULT: '#16A6B8', deep: '#0B7482' }, // « deep » : variante plus foncée pour le texte (contraste AA sur blanc)
        gris: { DEFAULT: '#EAF0F5', 600: '#D3DEE8' },
      },
      fontFamily: {
        sans: ['Barlow', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
        titre: ['"Barlow Semi Condensed"', 'Barlow', 'system-ui', 'Arial', 'sans-serif'],
      },
      borderRadius: { carte: '0.75rem' },
    },
  },
  plugins: [],
}
