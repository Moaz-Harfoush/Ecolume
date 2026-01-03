/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'primary-green': '#00ff88',
        'secondary-green': '#2d5a27',
        'accent-blue': '#00d4ff',
        'warm-yellow': '#ffeb3b',
        'deep-forest': '#0a1a0a',
        'light-mint': '#e8fff0',
        'glow-green': 'rgba(0, 255, 136, 0.3)',
        'glow-blue': 'rgba(0, 212, 255, 0.3)',
      },
      backgroundImage: {
        'radial-yellow': 'radial-gradient(circle, rgba(255, 235, 59, 0.1) 0%, transparent 70%)',
      },
      keyframes: {
        spinCustom: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spherePulse: {
          "0%, 100%": {
            transform: "scale(1) rotate(0deg)",
            boxShadow: "0 0 60px rgba(0,255,136,0.3)",
          },
          "50%": {
            transform: "scale(1.1) rotate(180deg)",
            boxShadow: "0 0 80px rgba(0,212,255,0.3)",
          },
        },
        rotateText: {
          "0%, 30%": {
            opacity: "1",
            transform: "rotate(0deg) scale(1)",
          },
          "33%, 66%": {
            opacity: "0",
            transform: "rotate(120deg) scale(0.8)",
          },
          "67%, 100%": {
            opacity: "0",
            transform: "rotate(240deg) scale(0.8)",
          },
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        orbitReverse: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
        flipGlow: {
          "0%": {
            transform: "rotateY(0) translateY(0)",
            boxShadow: "0 0 50px rgba(0,255,136,0.3)"

          },
          "100%": {
            transform: "rotateY(180deg) translateY(-10px)",
            boxShadow: "0 0 70px rgba(0,212,255,0.3)",
          }
        },
        expandRing: {
          '0%, 100%': { transform: 'scale(0.8)', opacity: '0.5' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
        },
        nodePulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.5)', opacity: '1' },
        },
        connectionFlow: {
          '0%, 100%': { opacity: '0.2', transform: 'scaleX(1)' },
          '50%': { opacity: '0.6', transform: 'scaleX(1.2)' },
        },
        floatOrganic: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg) scale(1)', opacity: '0.1' },
          '25%': { transform: 'translateY(-20px) rotate(90deg) scale(1.1)', opacity: '0.2' },
          '50%': { transform: 'translateY(10px) rotate(180deg) scale(0.9)', opacity: '0.15' },
          '75%': { transform: 'translateY(-10px) rotate(270deg) scale(1.05)', opacity: '0.18' },
        },
        bioFloat: {
          '0%': {
            transform: 'translateY(100vh) translateX(0) scale(0)',
            opacity: '0',
          },
          '10%': {
            opacity: '1',
            transform: 'translateY(90vh) translateX(10px) scale(1)',
          },
          '90%': {
            opacity: '1',
            transform: 'translateY(10vh) translateX(-10px) scale(1)',
          },
          '100%': {
            transform: 'translateY(-10vh) translateX(0) scale(0)',
            opacity: '0',
          },
        },
      },
      animation: {
        spinSlow: 'spinCustom 4s linear infinite',
        spherePulse: "spherePulse 6s ease-in-out infinite",
        rotateText: "rotateText 9s linear infinite",
        orbit: "orbit 15s linear infinite",
        orbitReverse: "orbitReverse 12s linear infinite",
        flipGlowPulse: "flipGlow 1.5s linear infinite alternate",
        expandRing: 'expandRing 4s ease-in-out infinite',
        nodePulse: 'nodePulse 2s ease-in-out infinite',
        connectionFlow: 'connectionFlow 4s ease-in-out infinite',
        floatOrganic: 'floatOrganic 20s ease-in-out infinite',
        bioFloat: 'bioFloat 6s linear infinite',
      },
    },
    screens: {
      'max-lg': {'max': '1024px'},
      'max-md': {'max': '768px'},
    },
  },
  
  plugins: [],
}

