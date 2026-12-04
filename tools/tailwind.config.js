// Builds site.css. Run tools/build-css.sh after adding or removing classes
// in any page; the site itself is published as plain files.
//
// The colour classes keep their Tailwind names but read the roles defined in
// tools/theme.css, which hold a light and a dark value each.
const role = (name) => `rgb(var(--o-${name}) / <alpha-value>)`;
const saffron = {
  50: '#fff8f0',
  100: '#fff0db',
  200: '#ffddb3',
  300: '#ffc580',
  400: '#ffaa4d',
  500: '#FF9933',
  600: '#e68a2e',
  700: '#cc7a29',
  800: '#995c1f',
  900: '#663d14',
};
// The label on a saffron fill is dark in both modes.
const onSaffron = '#16202a';

module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: { saffron },
      backgroundColor: {
        gray: { 950: role('bg'), 900: role('panel'), 800: role('panel-soft') },
      },
      borderColor: {
        gray: { 800: role('border'), 700: role('border-strong') },
      },
      textColor: {
        white: role('text'),
        gray: { 100: role('text'), 300: role('dim'), 400: role('muted'), 950: onSaffron },
        saffron: { 300: role('saffron-text-strong'), 400: role('saffron-text'), 500: role('saffron-text') },
        green: { 400: role('green-text') },
        yellow: { 400: role('amber-text') },
      },
    },
  },
};
