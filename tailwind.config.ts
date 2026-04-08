import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Backgrounds ──────────────────────────────
        natural:   '#F5F1EC', // off-white quente principal
        beige:     '#E8DED0', // bege claro natural
        limestone: '#D9D3CC', // cinza claro neutro
        warm:      '#FAF8F5', // branco quente
        // ── Primary brand ────────────────────────────
        rosewood:  '#A87C7C', // tom rosado principal (do Instagram)
        mauve:     '#9B6A6C', // variação mais escura do rosewood
        // ── Charcoal scale ───────────────────────────
        charcoal:  '#2C2B2B', // dark principal (textos)
        graphite:  '#4A4948', // dark secundário
        stone:     '#9B9693', // cinza médio claro
        // ── Accent ───────────────────────────────────
        wood:      '#D4B896', // tom de madeira clara
        accent:    '#B89A7C', // dourado/madeira para destaques
        // ── Aliases de compatibilidade ───────────────
        ivory:     '#F5F1EC',
        cream:     '#E8DED0',
        gold:      '#B89A7C',
      },
      fontFamily: {
        display: ['"Raleway"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        serif:   ['"Raleway"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
        widest3: '0.35em',
        widest4: '0.45em',
      },
    },
  },
  plugins: [],
} satisfies Config
