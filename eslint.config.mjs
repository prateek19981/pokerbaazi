import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReactConfig from "eslint-plugin-react";
import pluginReactNativeConfig from "eslint-plugin-react-native";
import {  fixupPluginRules } from '@eslint/compat'


export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"]
  },
  {
    ignores: ["ios/*", "android/*", "node_modules/*"]
  },
  {
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      }
    }
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      'react': fixupPluginRules(pluginReactConfig),
      'react-native': fixupPluginRules(pluginReactNativeConfig),
    }
  },
  {
    rules: {
      'comma-dangle': 'off',
      'brace-style': 'off',
      'generator-star-spacing': 'off',
      'no-undef': 'off',
      'no-unused-vars': 'off',
      'no-empty': 'off',
      'curly': 'off',
      'require-yield': 'off',
      'quotes': 'off',
      'quote-props': 'off',
      'padded-blocks': 'off',
      'func-call-spacing': 'off',
      'dot-notation': 'off',
      'multiline-ternary': 'off',
      'no-unexpected-multiline': 'off',
      'no-use-before-define': 'off',
      'prettier/prettier': 'off',
      'react/no-unescaped-entities': 'off',
      'react/prop-types': 'off',
      'react-hooks/exhaustive-deps': 'off',
      'react/display-name': 'off',
      'react-native/no-color-literals': 'error',
      'react-native/no-inline-styles': 'error',
      'react-native/no-raw-text': 'off',
      'react-native/no-single-element-style-arrays': 'error',
      'react-native/no-unused-styles': 'error',
      'react-native/sort-styles': 'off',
      'space-before-function-paren': 'off',
      '@typescript-eslint/ban-ts-ignore': 'off',
      '@typescript-eslint/indent': 'off',
      '@typescript-eslint/explicit-member-accessibility': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/member-delimiter-style': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-object-literal-type-assertion': 'off',
      '@typescript-eslint/no-empty-interface': 'off',
      '@typescript-eslint/no-shadow': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off'
    }
  }
];
