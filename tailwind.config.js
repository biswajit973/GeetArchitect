/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1A1A1A',
                accent: '#8A1538',
                background: '#FAFAFA',
            },
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
                serif: ['Montserrat', 'sans-serif'],
                display: ['Montserrat', 'sans-serif'],
                ui: ['Google Sans', 'Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
