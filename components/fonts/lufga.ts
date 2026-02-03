import localFont from "next/font/local";

/**
 * Lufga Sans - Primary font for body text and UI elements
 * Used for: body text, paragraphs, UI labels, buttons, inputs
 * Recommended weights: 400-600
 */
export const lufgaSans = localFont({
  src: [
    // Thin 100
    {
      path: "./LufgaThin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./LufgaThinItalic.ttf",
      weight: "100",
      style: "italic",
    },
    // ExtraLight 200
    {
      path: "./LufgaExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./LufgaExtraLightItalic.ttf",
      weight: "200",
      style: "italic",
    },
    // Light 300
    {
      path: "./LufgaLight.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./LufgaLightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    // Regular 400
    {
      path: "./LufgaRegular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./LufgaItalic.ttf",
      weight: "400",
      style: "italic",
    },
    // Medium 500
    {
      path: "./LufgaMedium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./LufgaMediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    // SemiBold 600
    {
      path: "./LufgaSemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./LufgaSemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },
    // Bold 700
    {
      path: "./LufgaBold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./LufgaBoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
    // ExtraBold 800
    {
      path: "./LufgaExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./LufgaExtraBoldItalic.ttf",
      weight: "800",
      style: "italic",
    },
    // Black 900
    {
      path: "./LufgaBlack.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./LufgaBlackItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial", "sans-serif"],
});

/**
 * Lufga Display - Font for headings and hero text
 * Used for: h1-h6, hero headlines, large display text
 * Recommended weights: 700-900
 */
export const lufgaDisplay = localFont({
  src: [
    // Medium 500 (for smaller headings)
    {
      path: "./LufgaMedium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./LufgaMediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    // SemiBold 600
    {
      path: "./LufgaSemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./LufgaSemiBoldItalic.ttf",
      weight: "600",
      style: "italic",
    },
    // Bold 700
    {
      path: "./LufgaBold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./LufgaBoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
    // ExtraBold 800
    {
      path: "./LufgaExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./LufgaExtraBoldItalic.ttf",
      weight: "800",
      style: "italic",
    },
    // Black 900
    {
      path: "./LufgaBlack.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./LufgaBlackItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial", "sans-serif"],
});

/**
 * Combined font class names for applying to root element
 */
export const fontVariables = `${lufgaSans.variable} ${lufgaDisplay.variable}`;
