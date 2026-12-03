// Builds site.css. Run tools/build-css.sh after adding or removing classes
// in any page; the site itself is published as plain files.
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        saffron: {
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
        },
      },
    },
  },
};
