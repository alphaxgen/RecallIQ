# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  # RecallIQ Landing Page

  Production-ready marketing site for RecallIQ, built with React, TypeScript, Vite, Tailwind, GSAP, Motion, and Lucide.

  ## Run

  ```bash
  npm install
  npm run dev
  ```

  ## Build

  ```bash
  npm run build
  ```

  ## Branding

  - Favicon / tab icon: `public/images/logo.svg`
  - Primary wordmark: `public/images/primary-logo.png`
  - Compact icon: `public/images/logo.svg`
  - Active content images: `public/images/banner-img-1.png`, `public/images/banner-img-2.png`, `public/images/hero.png`

  ## Notes

  - `dist/` is build output and should stay untracked.
  - Brand and asset cleanup now keeps only files used by the live site.
```js
