/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Inter"', "system-ui", "sans-serif"],
        script: ['"Dancing Script"', "cursive"],
      },
      colors: {
        ink: "#0a0a0a",
        cream: "#f4f2ed",
        "cream-2": "#eeebe4",
        gray: {
          100: "#f5f5f3",
          200: "#e5e5e0",
          300: "#c8c8c2",
          400: "#9a9a94",
          500: "#6e6e68",
          600: "#4a4a45",
          700: "#2a2a27",
          800: "#171716",
          900: "#0f0f0e",
        },
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-right": {
          "0%": { opacity: "0", transform: "translateX(-12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "fade-scale": {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "ring-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "ring-spin-reverse": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        "line-draw": {
          "0%": { transform: "scaleX(0)", opacity: "0" },
          "100%": { transform: "scaleX(1)", opacity: "1" },
        },
        "line-sweep": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        "orbit-dot": {
          "0%": { transform: "rotate(0deg) translateX(11rem) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(11rem) rotate(-360deg)" },
        },
        "flow-dot": {
          "0%": { transform: "translateX(-10%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateX(110%)", opacity: "0" },
        },
        "node-pop": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.08)" },
        },
        "node-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255,255,255,0)" },
          "50%": { boxShadow: "0 0 24px 4px rgba(255,255,255,0.18)" },
        },
        "active-cycle": {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        "shimmer-border": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 45%, 55%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        "glow-blink": {
          "0%, 100%": { filter: "brightness(1)" },
          "50%": { filter: "brightness(1.4)" },
        },
        "tile-drift": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-4px) rotate(-1deg)" },
        },
        "grid-drift": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "60px 60px" },
        },
        "bounce-down": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
        "orbit-1": {
          "0%": { transform: "rotate(0deg) translateX(var(--orbit-r, 13rem)) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(var(--orbit-r, 13rem)) rotate(-360deg)" },
        },
        "orbit-2": {
          "0%": { transform: "rotate(0deg) translateX(var(--orbit-r-2, 16rem)) rotate(0deg)" },
          "100%": { transform: "rotate(-360deg) translateX(var(--orbit-r-2, 16rem)) rotate(360deg)" },
        },
        "typing-caret": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "dash-march": {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-24" },
        },
        "modal-in": {
          "0%": { opacity: "0", transform: "translateY(24px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "detail-slide": {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "beam-sweep": {
          "0%": { transform: "translateX(-120%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateX(120%)", opacity: "0" },
        },
        "node-activate": {
          "0%": { transform: "scale(1) rotate(0deg)" },
          "25%": { transform: "scale(1.18) rotate(-3deg)" },
          "60%": { transform: "scale(1.08) rotate(2deg)" },
          "100%": { transform: "scale(1.1) rotate(0deg)" },
        },
        "breath-glow": {
          "0%, 100%": { filter: "brightness(1)" },
          "50%": { filter: "brightness(1.3)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "fade-in": "fade-in 1s ease-out both",
        "fade-right": "fade-right 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "fade-scale": "fade-scale 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        float: "float 6s ease-in-out infinite",
        "ring-spin": "ring-spin 24s linear infinite",
        "ring-spin-reverse": "ring-spin-reverse 36s linear infinite",
        "line-draw": "line-draw 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) 0.6s both",
        "line-sweep": "line-sweep 3s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        "orbit-dot": "orbit-dot 20s linear infinite",
        "flow-dot": "flow-dot 2.2s linear infinite",
        "node-pop": "node-pop 2.8s ease-in-out infinite",
        "node-glow": "node-glow 3s ease-in-out infinite",
        "active-cycle": "active-cycle 2.5s ease-in-out infinite",
        "shimmer-border": "shimmer-border 3.5s linear infinite",
        "scan-line": "scan-line 4s linear infinite",
        blink: "blink 2.6s ease-in-out infinite",
        "glow-blink": "glow-blink 2.2s ease-in-out infinite",
        "tile-drift": "tile-drift 5s ease-in-out infinite",
        "grid-drift": "grid-drift 16s linear infinite",
        "bounce-down": "bounce-down 2s ease-in-out infinite",
        "orbit-1": "orbit-1 22s linear infinite",
        "orbit-2": "orbit-2 32s linear infinite",
        "typing-caret": "typing-caret 1s step-end infinite",
        "dash-march": "dash-march 1.2s linear infinite",
        "modal-in": "modal-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "detail-slide": "detail-slide 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "beam-sweep": "beam-sweep 4s ease-in-out infinite",
        "node-activate": "node-activate 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "breath-glow": "breath-glow 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
