tailwind.config = {
  theme: {
    extend: {
      colors: {
        // Backgrounds
        'bg-main': '#120f1c',
        'bg-card-from': '#2d1b4e',
        'bg-card-to': '#1a112d',
        // Brand colors
        'brand-pink': '#f0528a',
        'brand-pink-light': '#f472b6',
        'brand-pink-dark': '#e11d48',
        'whatsapp-green': '#25D366',
        // Text
        'text-primary': '#FFFFFF',
        'text-secondary': '#B8BCC8',
        'text-muted': '#8b8f9c',
        // Borders
        'border-subtle': 'rgba(255,255,255,0.08)',
        'border-pink': '#f0528a',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-card': 'linear-gradient(145deg, #2d1b4e 0%, #1a112d 100%)',
        'gradient-text-brand': 'linear-gradient(to right, #f472b6, #e11d48)',
        'gradient-hero-glow': 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(240,82,138,0.25) 0%, rgba(225,29,72,0.15) 40%, transparent 70%)',
        'gradient-card-hover': 'linear-gradient(135deg, #f0528a, #e11d48)',
      },
      boxShadow: {
        'glow-pink': '0 0 60px rgba(240, 82, 138, 0.35), 0 0 100px rgba(225, 29, 72, 0.2)',
        'glow-pink-sm': '0 0 30px rgba(240, 82, 138, 0.25)',
        'glow-whatsapp': '0 8px 32px rgba(37, 211, 102, 0.4), 0 0 0 4px rgba(37, 211, 102, 0.15)',
        'btn-primary': '0 8px 32px rgba(240, 82, 138, 0.4), 0 4px 16px rgba(225, 29, 72, 0.25), inset 0 1px 0 rgba(255,255,255,0.15)',
        'card-hover': '0 25px 50px rgba(0,0,0,0.4), 0 0 60px rgba(240, 82, 138, 0.15)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'whatsapp-pulse': 'whatsapp-pulse 2s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slide-in-right 600ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'slide-in-left': 'slide-in-left 600ms cubic-bezier(0.4, 0, 0.2, 1) forwards',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        'whatsapp-pulse': {
          '0%, 100%': { boxShadow: '0 8px 32px rgba(37, 211, 102, 0.4), 0 0 0 4px rgba(37, 211, 102, 0.15)' },
          '50%': { boxShadow: '0 8px 32px rgba(37, 211, 102, 0.5), 0 0 0 8px rgba(37, 211, 102, 0.1)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      transitionTimingFunction: {
        'expo': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
}