export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { burgundy: "#421525", snow: "#FEFEFE" },
      fontFamily: { display: ['"Playfair Display"', "serif"], body: ["Cairo", "sans-serif"] }
    }
  },
  plugins: []
}
