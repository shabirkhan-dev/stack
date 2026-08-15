import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/**'],
  },
  {
    // New strict compiler-style rules from eslint-plugin-react-hooks v7 (shipped
    // with eslint-config-next 16). They flag long-standing pre-existing patterns
    // (e.g. shadcn's use-mobile effect, ref reads during render). Re-enable and
    // fix incrementally when migrating those components.
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/use-memo': 'off',
    },
  },
  {
    // Vendored bazza/ui data-table-filter (kept close to upstream for easy updates)
    files: ['components/data-table-filter/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-this-alias': 'off',
      'react-hooks/rules-of-hooks': 'off',
      'react-hooks/exhaustive-deps': 'off',
    },
  },
];

export default eslintConfig;
