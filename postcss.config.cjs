// Load Tailwind only if it's installed to allow CDN prototyping when package isn't installed.
const plugins = {};
try {
  // If tailwindcss is installed, include it
  require.resolve('tailwindcss');
  plugins.tailwindcss = {};
} catch (e) {
  // tailwindcss not installed; skip adding the plugin.
}

// Autoprefixer is safe to include
plugins.autoprefixer = {};

module.exports = { plugins };
