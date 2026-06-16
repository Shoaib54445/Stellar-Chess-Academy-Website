export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#172B1C",
        ivory: "#F5F3EA",
        gold: "#5E8500",
        cream: "#FBF8EF",
        slateText: "#485545"
      },
      fontFamily: {
        heading: ['"Playfair Display"', "serif"],
        body: ["Inter", "sans-serif"],
        label: ["Montserrat", "sans-serif"]
      },
      boxShadow: {
        gold: "0 20px 60px rgba(94, 133, 0, 0.22)"
      }
    }
  },
  plugins: []
};
