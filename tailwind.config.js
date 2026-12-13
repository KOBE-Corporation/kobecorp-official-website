/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Désactiver le purge en mode dev pour garantir la cohérence
  // En production, Tailwind purge automatiquement
  safelist: [], // Liste des classes à toujours inclure (vide = pas de safelist)
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Bleu électrique mascotte KOBE (validé 2026-12-10)
        brand: {
          50: '#eef6ff',
          100: '#d6e9ff',
          200: '#a8d0ff',
          300: '#6aafff',
          400: '#1FC3FB',
          500: '#0071FC',
          600: '#0048DC',
          700: '#022D8F',
          800: '#021f66',
          900: '#01143f',
        },
        // Jaune mascotte — accent rare
        accent: {
          50: '#fff8e0',
          100: '#ffefb3',
          200: '#ffe27a',
          300: '#FDCF02',
          400: '#FDC002',
          500: '#FDC002',
          600: '#F6A002',
          700: '#8A6A00',
        },
        night: {
          bg: '#050914',
          surface: '#0D1B30',
          text: '#F3F6FA',
          muted: '#AAB8CA',
        },
        glow: '#1FC3FB',
        // Gris neutre épuré (raffiné)
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e8e8e8',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
        // Texte principal (plus foncé pour meilleur contraste)
        ink: '#171717',
        // Slate conservé pour compatibilité
        slate: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        // Success & Error
        success: {
          500: '#10b981',
          600: '#059669',
        },
        error: {
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      boxShadow: {
        soft: '0 20px 50px -25px rgba(17, 24, 39, 0.35)',
        card: '0 2px 8px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.08)',
        subtle: '0 1px 3px rgba(0, 0, 0, 0.05)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.15), transparent 35%), radial-gradient(circle at 80% 0%, rgba(191,219,254,0.2), transparent 40%)',
        'organic-shapes': 'radial-gradient(ellipse at top left, rgba(191,219,254,0.3) 0%, transparent 50%), radial-gradient(ellipse at top right, rgba(191,219,254,0.25) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
}
