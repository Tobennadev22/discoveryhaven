/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Brand palette (Brand and Copy Brief, November 2026).
      // Yellow and turquoise are sampled from the supplied logo files;
      // the charcoal canvas is a design choice.
      //
      //   ink        charcoal canvas, and the text colour on bright fills
      //   panel      raised surfaces on the canvas (cards, FAQ, forms)
      //   yellow     primary buttons and bold bands, always with ink text
      //   turquoise  secondary feature panels, always with ink text
      //
      // Text on ink / panel is white. Never put white text on yellow or
      // turquoise: it is not readable.
      colors: {
        ink: "#101B22",
        panel: "#192A35",
        panelLight: "#22384A",
        yellow: "#FFEC00",
        yellowHover: "#FFF250",
        turquoise: "#05C2DC",
        turquoiseHover: "#3DD3E8",
      },
      fontFamily: {
        heading: ['"Cherry Bomb One"', "cursive"],
        body: ["Nunito", "sans-serif"],
      },
      // Heading scale, one token per level (desktop size in brackets):
      // h1 60px, h2 48px, h3 32px, h4 24px, h5 18px, h6 16px. Each step
      // scales down fluidly on smaller screens.
      fontSize: {
        h1: ["clamp(2.5rem, 1.75rem + 3vw, 3.75rem)", { lineHeight: "1.05" }],
        h2: ["clamp(2.125rem, 1.6rem + 2.1vw, 3rem)", { lineHeight: "1.1" }],
        h3: ["clamp(1.625rem, 1.4rem + 0.9vw, 2rem)", { lineHeight: "1.2" }],
        h4: ["clamp(1.3125rem, 1.2rem + 0.45vw, 1.5rem)", { lineHeight: "1.3" }],
        h5: ["1.125rem", { lineHeight: "1.4" }],
        h6: ["1rem", { lineHeight: "1.4" }],
        lead: [
          "clamp(1.125rem, 1.04rem + 0.35vw, 1.3125rem)",
          { lineHeight: "1.6" },
        ],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        // The "sticker" edge that buttons press into. Black, so it still
        // reads under bright buttons sitting on the charcoal canvas.
        press: "0 4px 0 0 #000000",
        "press-sm": "0 3px 0 0 #000000",
        lift: "0 12px 32px -12px rgba(0,0,0,0.6)",
      },
      maxWidth: {
        prose: "62ch",
      },
    },
  },
  plugins: [],
};
