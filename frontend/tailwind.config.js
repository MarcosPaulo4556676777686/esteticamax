/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f6efe7",
        paper: "#fffaf5",
        wine: "#7a1626",
        wineDeep: "#54101b",
        nude: "#ead9c9",
        gold: "#c79a5e",
        ink: "#24191a",
        taupe: "#7f6d67",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 60px rgba(122, 22, 38, 0.14)",
        panel: "0 16px 45px rgba(114, 78, 48, 0.12)",
      },
      backgroundImage: {
        bloom:
          "radial-gradient(circle at top left, rgba(255,255,255,0.95), rgba(246,239,231,0.78) 40%, rgba(232,208,189,0.22) 100%)",
      },
    },
  },
  plugins: [],
};
