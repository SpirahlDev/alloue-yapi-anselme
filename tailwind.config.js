/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ts}"],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        'canvas-alt': 'var(--canvas-alt)',
        surface: 'var(--surface)',
        'surface-quote': 'var(--surface-quote)',
        'surface-sage': 'var(--surface-sage)',
        'surface-inverse': 'var(--surface-inverse)',
        'chip-bg': 'var(--chip-bg)',
        ink: 'var(--ink)',
        'ink-muted': 'var(--ink-muted)',
        'ink-inverse': 'var(--ink-inverse)',
        'ink-inverse-muted': 'var(--ink-inverse-muted)',
        lime: 'var(--lime)',
        'on-lime': 'var(--on-lime)',
        olive: 'var(--olive)',
        link: 'var(--link)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        forest: 'var(--forest)',
        danger: 'var(--danger)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      maxWidth: {
        container: 'var(--container-max)',
      },
    },
  },
  plugins: [],
}
