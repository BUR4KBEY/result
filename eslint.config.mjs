import prettierRecommended from 'eslint-plugin-prettier/recommended';
import perfectionist from 'eslint-plugin-perfectionist';
import unicorn from 'eslint-plugin-unicorn';
import tseslint from 'typescript-eslint';
import eslint from '@eslint/js';

export default tseslint.config(
  {
    ignores: ['**/node_modules/**', '**/dist/**', '**/coverage/**']
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  prettierRecommended,
  perfectionist.configs['recommended-line-length'],
  unicorn.configs['recommended'],
  {
    rules: {
      // conflicts with the JSDoc style used throughout
      'unicorn/no-asterisk-prefix-in-documentation-comments': 'off',
      // would break the `/** @type {...} */` JSDoc idiom
      'unicorn/single-line-block-comment-style': 'off',
      // does not understand TypeScript `this is X` narrowing
      'unicorn/no-undeclared-class-members': 'off',
      // `prevent-abbreviations` was renamed; `err`/`fn` are deliberate public names
      'unicorn/name-replacements': 'off',
      'unicorn/prefer-module': 'off'
    }
  }
);
