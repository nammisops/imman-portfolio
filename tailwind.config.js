/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  // Classes toggled at runtime by the accordion JS never appear literally in the
  // markup the scanner sees, so we pin them here to guarantee they survive purge.
  safelist: [
    // Accordion runtime classes
    'grid-rows-[0fr]',
    'grid-rows-[1fr]',
    'rotate-90',
    'scale-0',
    // Navy utilities with hover variants
    { pattern: /^(bg|text|border)-navy(\/\S+)?$/, variants: ['hover'] },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Light theme: "ink" is the dark foreground. Headings use full
        // strength (near-black slate-900); reduced-opacity variants
        // (text-ink/70, /40) become the soft greys for body copy and labels.
        ink: '#0f172a',
        // "line" is the subtle divider/border on the light canvas (slate-200).
        line: '#e2e8f0',
        // Deep navy accent, intentional and minimal, for tags, hover rings,
        // and primary actions.
        navy: '#1e3a5f',
      },
    },
  },
  plugins: [],
};
