import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";
import storybookPlugin from "eslint-plugin-storybook";

export default tseslint.config(
    {
        ignores: ["dist/", "eslint.config.js", "vite.config.ts"],
    },
    ...tseslint.configs.recommended,
    eslintConfigPrettier,
    ...storybookPlugin.configs["flat/recommended"],
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                { ignoreRestSiblings: true },
            ],
            "@typescript-eslint/no-use-before-define": "off",
            "no-debugger": "warn",
            "no-console": ["warn", { allow: ["warn", "error"] }],
        },
    },
);
