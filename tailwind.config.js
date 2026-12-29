/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './*.html',
    './assets/design-system.html',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        vm: {
          canvas: 'var(--vm-bg-canvas)',
          surface: 'rgb(var(--vm-bg-surface-rgb) / <alpha-value>)',
          subtle: 'rgb(var(--vm-bg-subtle-rgb) / <alpha-value>)',
          muted: 'rgb(var(--vm-bg-muted-rgb) / <alpha-value>)',
          navy: {
            DEFAULT: 'rgb(var(--vm-bg-navy-rgb) / <alpha-value>)',
            soft: 'rgb(var(--vm-bg-navy-soft-rgb) / <alpha-value>)',
            border: 'rgb(var(--vm-bg-navy-border-rgb) / <alpha-value>)',
          },
          brand: {
            DEFAULT: 'rgb(var(--vm-brand-rgb) / <alpha-value>)',
            hover: 'var(--vm-brand-hover)',
            active: 'var(--vm-brand-active)',
            soft: 'rgb(var(--vm-brand-soft-rgb) / <alpha-value>)',
            border: 'var(--vm-brand-border)',
            text: 'var(--vm-brand-text)',
          },
          ink: {
            DEFAULT: 'var(--vm-text-primary)',
            secondary: 'var(--vm-text-secondary)',
            muted: 'var(--vm-text-muted)',
            subtle: 'var(--vm-text-subtle)',
            inverse: 'var(--vm-text-inverse)',
            'inverse-muted': 'var(--vm-text-inverse-muted)',
          },
          line: {
            subtle: 'var(--vm-border-subtle)',
            DEFAULT: 'var(--vm-border-default)',
            strong: 'var(--vm-border-strong)',
          },
          success: {
            DEFAULT: 'var(--vm-status-success)',
            bg: 'var(--vm-status-success-bg)',
            border: 'var(--vm-status-success-border)',
            text: 'var(--vm-status-success-text)',
          },
          warning: {
            DEFAULT: 'var(--vm-status-warning)',
            bg: 'rgb(var(--vm-status-warning-bg-rgb) / <alpha-value>)',
            border: 'var(--vm-status-warning-border)',
            text: 'var(--vm-status-warning-text)',
          },
          danger: {
            DEFAULT: 'var(--vm-status-danger)',
            bg: 'var(--vm-status-danger-bg)',
            border: 'var(--vm-status-danger-border)',
            text: 'var(--vm-status-danger-text)',
          },
          info: {
            DEFAULT: 'var(--vm-status-info)',
            bg: 'var(--vm-status-info-bg)',
            border: 'var(--vm-status-info-border)',
            text: 'var(--vm-status-info-text)',
          },
          dist: {
            '42': 'var(--vm-dist-42)',
            '21': 'var(--vm-dist-21)',
            '10': 'var(--vm-dist-10)',
            '5': 'var(--vm-dist-5)',
          },
        },
      },
      spacing: {
        '18': '4.5rem',
      },
      borderRadius: {
        '2xs': '0.125rem',
        'vm-sm': 'var(--vm-radius-sm)',
        'vm-md': 'var(--vm-radius-md)',
        'vm-lg': 'var(--vm-radius-lg)',
        'vm-xl': 'var(--vm-radius-xl)',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        '2xs': '0 1px 1px 0 rgba(0, 0, 0, 0.04)',
        'vm-card': 'var(--vm-shadow-card)',
        'vm-raised': 'var(--vm-shadow-raised)',
        'vm-focus': '0 0 0 3px rgba(159, 18, 57, 0.22)',
      },
      opacity: {
        '98': '0.98',
      },
      backdropBlur: {
        'xs': '2px',
      },
      transitionTimingFunction: {
        'vm': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
