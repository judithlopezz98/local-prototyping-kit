# AI agent reference

Use tokens before inventing values. Prefer existing components before creating new ones. Keep DevOps screens dense, scannable and status-first.

## Rules
- Import from `src/index.ts`.
- Use semantic status: success, warning, danger, info, neutral.
- Forms use `Field` with label and help text.
- Tables use `Table`; pipeline state uses `PipelineStage` and `StatusDot`; logs use `LogViewer`.
- Do not hard-code colours when a token exists in `src/tokens/tokens.json`.
- Accessibility: labels, focusable controls, aria roles for tabs/modal/progress/switch.

## Components
- `Button`
- `IconButton`
- `Input`
- `SearchInput`
- `Textarea`
- `Select`
- `Checkbox`
- `Radio`
- `Switch`
- `Field`
- `Badge`
- `Tag`
- `Avatar`
- `Card`
- `Alert`
- `Toast`
- `Tooltip`
- `Tabs`
- `Breadcrumb`
- `Pagination`
- `Table`
- `Modal`
- `Menu`
- `Progress`
- `Spinner`
- `Skeleton`
- `EmptyState`
- `Stat`
- `StatusDot`
- `PipelineStage`
- `LogViewer`
- `SegmentedControl`
- `Accordion`
- `Divider`
- `Link`
