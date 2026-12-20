# Local Prototyping Kit

## Live prototype

[![Open Storybook](https://img.shields.io/badge/Open_Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)](https://judithlopezz98.github.io/local-prototyping-kit/?path=/story/design-library--home)

[Open the live Storybook prototype](https://judithlopezz98.github.io/local-prototyping-kit/?path=/story/design-library--home)

A visual design library inspired by the Jenkins Design Library. It includes a responsive catalogue, 21 component pages, interactive examples, code snippets and four patterns. Icons use the locally bundled Material Symbols Rounded font.

This is an independent React reference implementation. It is not the official Jenkins library.

## Run locally

Install Node.js 20 or later, then run

```bash
npm ci
npm run storybook
```

Open [Storybook](http://127.0.0.1:6006/) and select **Design Library → Home**.

## Standalone preview

Open [preview.html](./preview.html) in a browser. The generated files in `preview-assets/` are included. After editing the catalogue or components, regenerate them with

```bash
npm run build-preview
```

## Verify and build

```bash
npm run typecheck
npm run build-storybook
```

The static Storybook is written to `storybook-static/`. The GitHub Pages site serves that build from the `gh-pages` branch.

## Structure

- `src/components/` contains the reusable React controls.
- `src/catalogue/` contains the library home, component and pattern pages, examples and styles.
- `src/tokens/` contains the design tokens.
- `.storybook/` configures the Storybook catalogue.
- `src/index.ts` exports the public components.

## References

- [Jenkins Design Library 3](https://www.jenkins.io/blog/2025/01/10/design-library/)
- [Material Symbols](https://fonts.google.com/icons)

Material Symbols are distributed under the Apache 2.0 license. A copy is included in `preview-assets/material-symbols-LICENSE.txt`.
