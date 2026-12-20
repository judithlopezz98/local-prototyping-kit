# Working on this design system with Codex

Judith wants to build this visually with Codex, not just keep a zip. This file is the handoff.

## 1. See it first, no install needed
Open `preview.html` in any browser. It shows tokens, actions, forms, status, pipeline stages, table, logs and feedback patterns in one page.

## 2. Open the folder in Codex
Unzip `devops-design-system-reference.zip` (or clone the GitHub repo once it exists) and open the `devops-design-system-reference` folder in Codex. Codex reads `AGENTS.md` automatically: tokens first, existing components before new ones, semantic status, accessible controls.

## 3. Run Storybook for the real catalogue
```bash
npm install
npm run storybook
```
Then open http://localhost:6006 . Every component in `src/components/` has a story next to it, for example `Button.tsx` and `Button.stories.tsx`.

Verified on 20 Dec 2026: `npm install`, `npm run typecheck` and `npm run build-storybook` all pass. The static build lands in `storybook-static/` (gitignored).

## 4. Prompts that work well in Codex
- "Read AGENTS.md and docs/ai-reference.md, then build a pipeline runs page using only existing components and tokens."
- "Add a Drawer component following the patterns in Modal and Menu, with a story, and export it from src/index.ts."
- "Audit src/components for hard-coded colours and replace them with tokens from src/tokens/tokens.json."
- "Create a dashboard example story combining Stat, Table, PipelineStage and LogViewer."
- "Improve the visual polish of preview.html without changing component APIs."

## 5. Rules to keep
- Generic and original only. No confidential company material, assets, code or internal documentation.
- Import from `src/index.ts`.
- Semantic status only: success, warning, danger, info, neutral.
- Forms use `Field` with label and help text. Tables use `Table`. Pipeline state uses `PipelineStage` and `StatusDot`. Logs use `LogViewer`.
- Accessibility: labels, focusable controls, aria roles for tabs, modal, progress and switch.
- After changes, run `npm run typecheck` and `npm run build-storybook`.

## 6. Publish to GitHub when ready
Create an empty repo on GitHub, then from this folder:
```bash
git add .
git commit -m "DevOps design system reference with Storybook and AI guidance"
git branch -M main
git remote add origin https://github.com/judithlopezz98/devops-design-system-reference.git
git push -u origin main
```
Storybook can later be published with GitHub Pages from `storybook-static/`, or linked from the portfolio and Figma Community profile.
