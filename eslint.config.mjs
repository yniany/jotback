import tsparser from '@typescript-eslint/parser';
import { defineConfig, globalIgnores } from 'eslint/config';
import obsidianmd from 'eslint-plugin-obsidianmd';

export default defineConfig([
    ...obsidianmd.configs.recommended,
    {
        files: ['src/**/*.ts'],
        languageOptions: {
            parser: tsparser,
            parserOptions: { project: './tsconfig.json' },
        },
        rules: {
            '@typescript-eslint/no-unsafe-argument': 'error',
            '@typescript-eslint/no-unsafe-assignment': 'error',
            '@typescript-eslint/no-unsafe-call': 'error',
            '@typescript-eslint/no-unsafe-member-access': 'error',
            '@typescript-eslint/no-unsafe-return': 'error',
            // Temporary: obsidian@1.16.0 deprecated .instanceOf() while eslint-plugin-obsidianmd@0.6.0 still enforces it
            'obsidianmd/prefer-instanceof': 'off',
        },
    },
    globalIgnores([
        'node_modules/**',
        'test-vault/**',
        'main.js',
        'tests/**',
        'explorations/**',
        'esbuild.config.mjs',
        'generate_mocks.js',
    ]),
]);
