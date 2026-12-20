import React, {useState} from "react";
import {Button, Card, Field, Input, Select, Checkbox, Radio, Switch, Table, Modal, Menu, Tooltip, Toast, Banner, EmptyState, Progress, FileInput, RepeatableList, Icon, AppBar, Tabs, Dropdown, Breadcrumb} from "../index";

export function Example({slug, alternate = false}: {slug: string; alternate?: boolean}) {
  const [value, setValue] = useState(alternate ? "Staging" : "Production");
  const [enabled, setEnabled] = useState(!alternate);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [active, setActive] = useState("Overview");
  const [progress, setProgress] = useState(alternate ? 25 : 65);
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);
  const feedback = message && <div className="kit-feedback" role="status">{message}</div>;
  switch (slug) {
    case "buttons": return <div><div className="kit-example-row">{(alternate ? ["secondary","ghost","danger"] as const : ["primary","secondary","danger"] as const).map(variant =>
      <Button key={variant} variant={variant} onClick={() => setMessage(`${variant} action selected`)}>{variant === "primary" ? "Run pipeline" : variant === "danger" ? "Delete" : variant === "ghost" ? "View logs" : "Cancel"}</Button>)}
      <Button disabled>Disabled</Button></div>{feedback}</div>;
    case "cards": return <Card title={alternate ? "Deployment" : "Build details"}><p>{alternate ? "Production · Ready" : "Build #104 · main"}</p><Button variant="secondary" onClick={() => setMessage("Details expanded")}>View details</Button>{feedback}</Card>;
    case "inputs": return <Field label="Pipeline name" help={alternate ? "Use a descriptive name." : "Enter at least 3 characters."}><Input aria-label="Pipeline name" placeholder="main-build" value={name} onChange={event => setName(event.target.value)} aria-invalid={name.length > 0 && name.length < 3}/>{name.length > 0 && <div className={name.length < 3 ? "kit-error" : "kit-valid"}>{name.length < 3 ? "Enter at least 3 characters." : "Name is valid."}</div>}</Field>;
    case "select": return <Field label="Environment" help="Choose the target environment."><Select aria-label="Environment" value={value} onChange={event => setValue(event.target.value)}>{["Production","Staging","Development"].map(v => <option key={v}>{v}</option>)}</Select></Field>;
    case "checkboxes": return <div className="kit-stack"><Checkbox label="Notify on failure" defaultChecked={!alternate}/><Checkbox label="Include build logs"/><Checkbox label="Send summary" disabled/></div>;
    case "radios": return <div className="kit-stack"><Radio label="Automatic" name={alternate ? "mode-alt" : "mode"} defaultChecked={!alternate}/><Radio label="Manual" name={alternate ? "mode-alt" : "mode"} defaultChecked={alternate}/></div>;
    case "toggle": return <Switch label="Automatic deploy" checked={enabled} onChange={setEnabled}/>;
    case "table": return <Table columns={["Build","Status","Duration"]} rows={[["#104","Passed","6m 12s"],["#103","Queued","—"],["#102","Failed","3m 08s"]]}/>;
    case "dialogs": return <><Button onClick={() => setOpen(true)}>Open dialog</Button><Modal open={open} title="Build details" onClose={() => setOpen(false)}>Build #104 · main</Modal></>;
    case "menu": return <><Menu items={["Rename","Duplicate","Archive"]} onSelect={setMessage}/>{feedback}</>;
    case "tooltips": return <Tooltip label="Refresh build history"><Button variant="secondary" onClick={() => setMessage("History refreshed")}><Icon name="refresh" size={18}/> Refresh</Button></Tooltip>;
    case "notifications": return <><Button onClick={() => setOpen(true)}>Show notification</Button>{open && <div className="kit-notification"><Toast message="Changes saved"/><Button variant="ghost" onClick={() => setOpen(false)} aria-label="Dismiss notification"><Icon name="close" size={18}/></Button></div>}</>;
    case "banner": return <div className="kit-stack"><Banner tone={alternate ? "danger" : "info"} title={alternate ? "Build failed" : "Build scheduled"}>Review the build details for more information.</Banner><Banner tone="success" title="Changes saved"/><Banner tone="warning" title="Workers are busy"/></div>;
    case "empty-states": return <><EmptyState title="No builds yet" description="Run your first pipeline to see build history." action={<Button onClick={() => setMessage("Pipeline queued")}>Run pipeline</Button>}/>{feedback}</>;
    case "progress": return <div className="kit-stack"><Progress value={progress}/><span>{progress}% complete</span><Button variant="secondary" onClick={() => setProgress(p => Math.min(100, p + 10))} disabled={progress >= 100}>Advance</Button></div>;
    case "file-input": return <FileInput label="Choose a file" onChange={files => setMessage(files?.[0]?.name || "")}/>;
    case "repeatable-list": return <RepeatableList label="Environment"/>;
    case "symbols": return <div className="kit-symbols">{["settings","search","check_circle","warning","error","notifications","folder","terminal","play_arrow","more_horiz","close","add"].map(icon => <div key={icon}><Icon name={icon} size={28}/><small>{icon}</small></div>)}</div>;
    case "app-bars": return <AppBar title="Build dashboard"><Button variant="secondary" onClick={() => setCount(c => c + 1)}>Refresh</Button><span aria-live="polite">{count > 0 && ` ${count}`}</span></AppBar>;
    case "tabs": return <><Tabs items={["Overview","Runs","Settings"]} active={active} onChange={setActive}/><p>{active} content</p></>;
    case "dropdown": return <><Dropdown label="Actions" items={["Rename","Duplicate","Archive"]} onSelect={setMessage}/>{feedback}</>;
    case "form-validation": return <div className="kit-stack"><Field label="Pipeline name" help="Enter at least 3 characters."><Input aria-label="Pipeline name" value={name} onChange={event => setName(event.target.value)} aria-invalid={name.length > 0 && name.length < 3}/></Field>{name && <Banner tone={name.length < 3 ? "danger" : "success"} title={name.length < 3 ? "Name is too short" : "Name is valid"}/>}</div>;
    case "status-feedback": return <div className="kit-stack"><Banner tone={progress === 100 ? "success" : "info"} title={progress === 100 ? "Build complete" : "Build in progress"}/><Progress value={progress}/><Button onClick={() => setProgress(p => Math.min(100, p + 25))} disabled={progress === 100}>Advance build</Button></div>;
    case "navigation": return <><Breadcrumb items={["Home","Builds"]}/><Tabs items={["Overview","Runs","Settings"]} active={active} onChange={setActive}/><p>{active} content</p></>;
    case "editable-list": return <RepeatableList label="Environment"/>;
    default: return null;
  }
}
