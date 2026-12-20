import nextVitals from "eslint-config-next/core-web-vitals";

// react-hooks 7 (eslint-config-next 16) adds React Compiler rules this code predates; warn until it's refactored.
const config = [
  ...nextVitals,
  {
    rules: {
      "react-hooks/immutability": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
    },
  },
  { ignores: [".next/**", "node_modules/**"] },
];

export default config;
