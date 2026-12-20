export type Entry = {slug: string; title: string; icon: string; description: string; component: string; code: string};
export const components: Entry[] = [
  {slug:"buttons",title:"Buttons",icon:"smart_button",description:"Trigger an action with a clear, recognizable control.",component:"Button",code:'<Button variant="primary">Run pipeline</Button>'},
  {slug:"cards",title:"Cards",icon:"view_agenda",description:"Group related content and actions in a bordered surface.",component:"Card",code:'<Card title="Build details">Build #104 · main</Card>'},
  {slug:"inputs",title:"Inputs",icon:"text_fields",description:"Collect text with labels, help and validation messages.",component:"Field, Input",code:'<Field label="Pipeline name" help="Use a descriptive name.">\n  <Input placeholder="main-build" />\n</Field>'},
  {slug:"select",title:"Select",icon:"arrow_drop_down_circle",description:"Choose one option from a list of available values.",component:"Select",code:'<Select aria-label="Environment">\n  <option>Staging</option>\n  <option>Production</option>\n</Select>'},
  {slug:"checkboxes",title:"Checkboxes",icon:"check_box",description:"Allow independent selection of multiple options.",component:"Checkbox",code:'<Checkbox label="Notify on failure" defaultChecked />'},
  {slug:"radios",title:"Radios",icon:"radio_button_checked",description:"Select one option from a mutually exclusive group.",component:"Radio",code:'<Radio label="Automatic" name="mode" defaultChecked />'},
  {slug:"toggle",title:"Toggle",icon:"toggle_on",description:"Switch a setting on or off immediately.",component:"Switch",code:'<Switch label="Automatic deploy" checked={enabled} onChange={setEnabled} />'},
  {slug:"table",title:"Table",icon:"table_rows",description:"Present structured data in scannable rows and columns.",component:"Table",code:'<Table columns={["Build", "Status"]} rows={[["#104", "Passed"]]} />'},
  {slug:"dialogs",title:"Dialogs",icon:"web_asset",description:"Focus attention on a task or a decision in a modal dialog.",component:"Modal",code:'<Modal open={open} title="Build details" onClose={() => setOpen(false)}>\n  Build #104\n</Modal>'},
  {slug:"menu",title:"Menu",icon:"menu",description:"Offer a compact list of contextual actions.",component:"Menu",code:'<Menu items={["Rename", "Duplicate"]} onSelect={setSelection} />'},
  {slug:"tooltips",title:"Tooltips",icon:"chat_bubble_outline",description:"Reveal short supplementary information on hover or focus.",component:"Tooltip",code:'<Tooltip label="Refresh build history"><Button>Refresh</Button></Tooltip>'},
  {slug:"notifications",title:"Notifications",icon:"notifications",description:"Confirm a recent action with concise feedback.",component:"Toast",code:'<Toast message="Changes saved" />'},
  {slug:"banner",title:"Banner",icon:"campaign",description:"Highlight important information with a semantic message.",component:"Banner",code:'<Banner tone="warning" title="Build delayed">Workers are busy.</Banner>'},
  {slug:"empty-states",title:"Empty States",icon:"inbox",description:"Explain an empty view and offer a useful next action.",component:"EmptyState",code:'<EmptyState title="No builds yet" description="Run a pipeline to get started." action={<Button>Run pipeline</Button>} />'},
  {slug:"progress",title:"Progress",icon:"hourglass_top",description:"Show how much of a known task has completed.",component:"Progress",code:'<Progress value={65} />'},
  {slug:"file-input",title:"File Input",icon:"upload_file",description:"Choose a local file and display its name.",component:"FileInput",code:'<FileInput label="Choose a file" onChange={setFiles} />'},
  {slug:"repeatable-list",title:"Repeatable List",icon:"playlist_add",description:"Add and remove rows of related form fields.",component:"RepeatableList",code:'<RepeatableList label="Environment" />'},
  {slug:"symbols",title:"Symbols",icon:"category",description:"Use Material Symbols Rounded for consistent iconography.",component:"Icon",code:'<Icon name="settings" size={24} label="Settings" />'},
  {slug:"app-bars",title:"App Bars",icon:"view_day",description:"Provide a consistent application header and actions.",component:"AppBar",code:'<AppBar title="Build dashboard"><Button>Refresh</Button></AppBar>'},
  {slug:"tabs",title:"Tabs",icon:"tab",description:"Switch between related sections of the same view.",component:"Tabs",code:'<Tabs items={["Overview", "Runs"]} active={active} onChange={setActive} />'},
  {slug:"dropdown",title:"Dropdown",icon:"expand_more",description:"Reveal a small set of actions from a trigger.",component:"Dropdown",code:'<Dropdown label="Actions" items={["Rename", "Duplicate"]} onSelect={setSelection} />'}
];
export const patterns: Entry[] = [
  {slug:"form-validation",title:"Form validation",icon:"fact_check",description:"Pair fields with clear, immediate validation feedback.",component:"Field, Input, Banner",code:'<Field label="Pipeline name" help="Enter at least 3 characters.">\n  <Input value={name} onChange={event => setName(event.target.value)} />\n</Field>'},
  {slug:"status-feedback",title:"Status feedback",icon:"monitor_heart",description:"Communicate progress and results in context.",component:"Banner, Progress",code:'<Banner tone="success" title="Build complete" />\n<Progress value={100} />'},
  {slug:"navigation",title:"Navigation",icon:"alt_route",description:"Organize related views with breadcrumbs and tabs.",component:"Breadcrumb, Tabs",code:'<Breadcrumb items={["Home", "Builds"]} />\n<Tabs items={["Overview", "Runs"]} active={active} onChange={setActive} />'},
  {slug:"editable-list",title:"Editable list",icon:"format_list_bulleted",description:"Manage a growing set of entries in a form.",component:"RepeatableList",code:'<RepeatableList label="Environment" />'}
];
