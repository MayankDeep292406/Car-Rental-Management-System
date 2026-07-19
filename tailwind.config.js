const { ModuleDataListInstance } = require('twilio/lib/rest/marketplace/v1/moduleData');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/line-clamp')],
};
