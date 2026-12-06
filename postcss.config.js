module.exports = {
  plugins: [
    require("postcss-import"),
    require("autoprefixer"),
    // cssnano 10 runs the default preset without a `preset` key; plugin
    // settings go under `options`.
    require("cssnano")({
      options: {
        discardComments: { removeAll: true },
      },
    }),
  ],
};
