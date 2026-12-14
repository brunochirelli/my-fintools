export default {
  "*.{js,ts,tsx}": ["eslint --fix --no-warn-ignored", "prettier --write"],
  "!(*.{js,ts,tsx})": "prettier --write --ignore-unknown",
};
