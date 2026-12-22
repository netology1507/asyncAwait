import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: globals.jest,
    },
    ignores: ['node_modules/', 'dist/', 'coverage/'],
  },
  {
    files: ['src/**/*.js', '__tests__/**/*.js'],
    rules: {
      'semi': ['error', 'always'],
      'quotes': ['error', 'single'],
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['src/reader.js', 'src/parser.js'],
    rules: {
      'no-unused-vars': 'off',
    },
  },
];