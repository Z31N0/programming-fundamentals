import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    ignores: ["node_modules/**"]
  },
  {
    languageOptions: {
      ecmaVersion: 12,
      sourceType: "module",
      globals: {
        browser: true,
        es2021: true,
        node: true,
        mocha: true
      }
    },

    rules: {
      "no-console": "error", // WDF only removed no-console
      "no-alert": "error",
      "no-eval": "error",
      "no-restricted-syntax": [
        "error",
        { // WDF only
          selector: "CallExpression[callee.object.name='document'][callee.property.name='getElementById']",
          message: "Use of getElementById is not allowed."
        },
        {
          selector: "CallExpression[callee.object.name='document'][callee.property.name='getElementsByClassName']",
          message: "Use of getElementsByClassName is not allowed."
        },
        {
          selector: "CallExpression[callee.object.name='document'][callee.property.name='getElementsByTagName']",
          message: "Use of getElementsByTagName is not allowed."
        },
        // PF only
        {
          selector: "CallExpression[callee.object.name='console'][callee.property.name='log']",
          message: "Use console.log is not allowed: use io.write."
        },
        { // array allowed: pop, push, fill, keys (for Object.keys)
          selector: "CallExpression[callee.property.name=/^(at|concat|copyWithin|entries|every|filter|find|findIndex|findLast|findLastIndex|flat|flatMap|forEach|from|includes|indexOf|isArray|join|lastIndexOf|length|map|of|reduce|reduceRight|reverse|shift|slice|some|sort|splice|toReversed|toSorted|toSpliced|toString|unshift|valueOf|with)$/]",
          message: "The use of most built-in array functions is not allowed in this course: write your version of this function."
        },
        { // string allowed : charCodeAt, codePointAt, fromCharCode
          selector: "CallExpression[callee.property.name=/^(concat|endsWith|includes|indexOf|lastIndexOf|localeCompare|match|padEnd|padStart|repeat|replace|replaceAll|search|slice|split|startsWith|substr|substring|toLocaleLowerCase|toLocaleUpperCase|toLowerCase|toString|toUpperCase|trim|trimEnd|trimStart|valueOf)$/]",
          message: "The use of most built-in string functions is not allowed in this course: write your version of this function."
        }

      ],
      "semi": ["error", "always"],
      "quotes": ["error", "double"],
      "indent": ["error", 2], // removed for WDF
      "brace-style": ["error", "1tbs"],
      "camelcase": ["error", {properties: "always", ignoreGlobals: true}],
      // "prefer-template": "error", // not in PF
      "no-template-curly-in-string": "error",
      "no-unmodified-loop-condition": "error",
      "no-unreachable-loop": "error",
      "no-var": "error",
      "no-magic-numbers": "off",
      "no-shadow": "error",
      "space-infix-ops": "error",
      "no-undef": "off", // WDF only
      "prefer-const": ["error", {
        "destructuring": "any",
        "ignoreReadBeforeAssign": false
      }]
    }
  }
];
