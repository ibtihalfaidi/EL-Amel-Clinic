/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'glass-white': 'rgba(255, 255, 255, 0.45)',
        'clinic-cyan': '#06B6D4',
        'clinic-blue': '#2563EB',
      },
      backgroundImage: {
        'main-pattern': "radial-gradient(circle at top right, #E0F2FE, #F8FAFC 50%)",
      }
    },
  },
  plugins: [],
}