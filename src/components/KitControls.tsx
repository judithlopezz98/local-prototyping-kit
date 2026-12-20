import React, {useState} from "react";
import {Icon} from "./Icon";
import {Button} from "./Button";

export type BannerTone = "info" | "success" | "warning" | "danger";
export function Banner({tone = "info", title, children}: {tone?: BannerTone; title: string; children?: React.ReactNode}) {
  const icons = {info: "info", success: "check_circle", warning: "warning", danger: "error"};
  return <div className={`ds-banner ${tone}`} role={tone === "danger" ? "alert" : "status"}>
    <Icon name={icons[tone]} size={22}/><div><strong>{title}</strong>{children && <div>{children}</div>}</div>
  </div>;
}

export function FileInput({label = "Choose a file", onChange, ...props}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> & {label?: string; onChange?: (files: FileList | null) => void}) {
  const [filename, setFilename] = useState("");
  return <label className="ds-file-input"><span className="ds-file-button"><Icon name="upload_file" size={20}/>{label}</span>
    <span className="ds-file-name">{filename || "No file selected"}</span>
    <input {...props} type="file" onChange={event => {setFilename(Array.from(event.target.files || []).map(file => file.name).join(", ")); onChange?.(event.target.files);}}/>
  </label>;
}

export function RepeatableList({label = "Item"}: {label?: string}) {
  const [items, setItems] = useState([{id: 0, value: ""}]);
  const nextId = React.useRef(1);
  return <div className="ds-repeatable">{items.map((item, index) => <div className="ds-repeatable-row" key={item.id}>
    <label className="ds-label">{label} {index + 1}<input className="ds-input" value={item.value} onChange={event => setItems(items.map(i => i.id === item.id ? {...i, value: event.target.value} : i))}/></label>
    <Button variant="secondary" aria-label={`Remove ${label} ${index + 1}`} onClick={() => setItems(items.filter(i => i.id !== item.id))}><Icon name="delete" size={20}/></Button>
  </div>)}<Button variant="secondary" className="ds-inline-icon" onClick={() => setItems([...items, {id: nextId.current++, value: ""}])}><Icon name="add" size={20}/>Add {label.toLowerCase()}</Button></div>;
}

export function AppBar({title, children}: {title: string; children?: React.ReactNode}) {
  return <header className="ds-app-bar"><Icon name="apps"/><strong>{title}</strong><div>{children}</div></header>;
}

export function Dropdown({label, items, onSelect}: {label: string; items: string[]; onSelect: (item: string) => void}) {
  const [open, setOpen] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {if (!ref.current?.contains(event.target as Node)) setOpen(false);};
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);
  return <div className="ds-dropdown" ref={ref} onKeyDown={event => {if (event.key === "Escape") setOpen(false);}}>
    <Button variant="secondary" className="ds-inline-icon" aria-expanded={open} onClick={() => setOpen(!open)}>{label}<Icon name="expand_more" size={20}/></Button>
    {open && <div className="ds-menu">{items.map(item => <button key={item} onClick={() => {onSelect(item); setOpen(false);}}>{item}</button>)}</div>}
  </div>;
}
