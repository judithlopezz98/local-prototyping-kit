import React, {useEffect, useState} from "react";
import {Icon} from "../components/Icon";
import {components, patterns, type Entry} from "./data";
import {Example} from "./Example";
import "./catalogue.css";

type Props = {initialPage?: string; standalone?: boolean};
const all = [...components, ...patterns];
const route = (slug: string) => slug === "home" ? "#/" : `#/${patterns.some(p => p.slug === slug) ? "patterns" : "components"}/${slug}`;
const currentRoute = () => window.location.hash.split("/").filter(Boolean).pop() || "home";

function Thumbnail({entry}: {entry: Entry}) {
  const kind = ["buttons","inputs","select","file-input","dropdown"].includes(entry.slug) ? "field"
    : ["table","repeatable-list","menu"].includes(entry.slug) ? "rows"
    : ["banner","notifications","empty-states","progress"].includes(entry.slug) ? "notice" : "symbol";
  return <div className={`kit-thumbnail ${kind}`} aria-hidden="true">
    {kind === "field" ? <div className="kit-mini-field"><Icon name={entry.icon} size={19}/><span/></div>
      : kind === "rows" ? <div className="kit-mini-rows"><i/><i/><i/></div>
      : kind === "notice" ? <div className="kit-mini-notice"><Icon name={entry.icon} size={22}/><i/></div>
      : <div className="kit-mini-symbol"><Icon name={entry.icon} size={34}/></div>}
  </div>;
}

function CodeExample({entry, alternate = false}: {entry: Entry; alternate?: boolean}) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const state: Record<string, string> = {
    toggle: 'const [enabled, setEnabled] = useState(true);',
    dialogs: 'const [open, setOpen] = useState(false);',
    menu: 'const [selection, setSelection] = useState("");',
    dropdown: 'const [selection, setSelection] = useState("");',
    "file-input": 'const [files, setFiles] = useState<FileList | null>(null);',
    tabs: 'const [active, setActive] = useState("Overview");',
    navigation: 'const [active, setActive] = useState("Overview");',
    "form-validation": 'const [name, setName] = useState("");'
  };
  const body = entry.code.split("\n").map(line => "    " + line).join("\n");
  const code = `${state[entry.slug] ? 'import { useState } from "react";\n' : ""}import { ${entry.component} } from "./src";\n\nexport function Example() {\n  ${state[entry.slug] || ""}\n  return (\n${body}\n  );\n}`;
  async function copy() {
    try {await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1800);}
    catch {setCopied(false);}
  }
  return <div className="kit-example">
    <div className="kit-example-canvas"><Example slug={entry.slug} alternate={alternate}/></div>
    <div className="kit-example-toolbar"><button aria-expanded={shown} onClick={() => setShown(!shown)}><Icon name="code" size={18}/>{shown ? "Hide Code" : "View Code"}</button></div>
    {shown && <div className="kit-code"><button onClick={copy}>{copied ? "Copied" : "Copy"}</button><pre><code>{code}</code></pre></div>}
  </div>;
}

export function Catalogue({initialPage = "home", standalone = false}: Props) {
  const [page, setPage] = useState(() => standalone ? currentRoute() : initialPage);
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!standalone) return;
    const change = () => {setPage(currentRoute()); window.scrollTo(0, 0);};
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, [standalone]);
  function navigate(slug: string) {
    setPage(slug);
    setQuery("");
    if (standalone) window.location.hash = route(slug);
    window.scrollTo(0, 0);
  }
  function go(event: React.MouseEvent, slug: string) {event.preventDefault(); navigate(slug);}
  const entry = all.find(item => item.slug === page);
  const category = entry && patterns.includes(entry) ? "Patterns" : "Components";
  const matches = (item: Entry) => `${item.title} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase());
  function cards(items: Entry[]) {
    return <div className="kit-grid">{items.filter(matches).map(item =>
      <a className="kit-card" key={item.slug} href={route(item.slug)} onClick={event => go(event, item.slug)}>
        <Thumbnail entry={item}/><div className="kit-card-body"><h3>{item.title}<Icon name="arrow_forward" size={18}/></h3><p>{item.description}</p></div>
      </a>
    )}</div>;
  }
  function section(id: string) {
    if (page !== "home") navigate("home");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({behavior: "smooth"}), 30);
  }
  return <div className="kit">
    <header className="kit-header"><div className="kit-header-inner">
      <a className="kit-brand" href="#/" onClick={event => go(event, "home")}><span className="kit-brand-mark"><Icon name="deployed_code" size={26}/></span><span>Design Library<small>Local Prototyping Kit</small></span></a>
      <nav aria-label="Main navigation"><button onClick={() => section("kit-components")}>Components</button><button onClick={() => section("kit-patterns")}>Patterns</button></nav>
    </div></header>
    {page === "home" || !entry ? <>
      <section className="kit-hero"><div className="kit-hero-inner">
        <div className="kit-hero-copy"><div className="kit-eyebrow"><Icon name="auto_awesome" size={16}/> DESIGN LIBRARY</div>
          <h1>Local Prototyping Kit</h1>
          <p>Explore reusable components and patterns for consistent, accessible interfaces.</p>
          <button className="kit-hero-button" onClick={() => section("kit-components")}>Explore components <Icon name="arrow_forward" size={19}/></button>
        </div>
        <div className="kit-hero-art" aria-hidden="true"><div className="kit-art-window"><div className="kit-art-top"><i/><i/><i/></div><div className="kit-art-line"/><div className="kit-art-field"/><div className="kit-art-action"><Icon name="check" size={20}/> Ready</div></div><div className="kit-art-float"><Icon name="check_circle" size={27}/></div></div>
      </div></section>
      <main className="kit-home">
        <div className="kit-section-head" id="kit-components"><div><div className="kit-kicker">LIBRARY</div><h2>Components <span>{components.length}</span></h2><p>Individual building blocks for your interface.</p></div>
          <label className="kit-search"><Icon name="search" size={20}/><input aria-label="Search components and patterns" placeholder="Search library" value={query} onChange={event => setQuery(event.target.value)}/>{query && <button aria-label="Clear search" onClick={() => setQuery("")}><Icon name="close" size={18}/></button>}</label></div>
        {cards(components)}
        {!all.some(matches) && <p role="status">No components or patterns match your search.</p>}
        <div className="kit-section-head kit-pattern-head" id="kit-patterns"><div><div className="kit-kicker">GUIDANCE</div><h2>Patterns <span>{patterns.length}</span></h2><p>Common ways to combine components.</p></div></div>
        {cards(patterns)}
      </main>
    </> : <main className="kit-detail">
      <aside className="kit-sidebar" aria-label="Library navigation">
        {[["Components", components], ["Patterns", patterns]].map(([title, items]) => <div key={title as string}><h2>{title as string}</h2>
          {(items as Entry[]).map(item => <a key={item.slug} href={route(item.slug)} aria-current={page === item.slug ? "page" : undefined} onClick={event => go(event, item.slug)}>{item.title}</a>)}</div>)}
      </aside>
      <article className="kit-article" key={entry.slug}>
        <nav className="kit-breadcrumb" aria-label="Breadcrumb"><a href="#/" onClick={event => go(event, "home")}>Design Library</a><Icon name="chevron_right" size={17}/><a href="#/" onClick={event => go(event, "home")}>{category}</a><Icon name="chevron_right" size={17}/><span aria-current="page">{entry.title}</span></nav>
        <div className="kit-kicker">{category.toUpperCase()}</div><h1>{entry.title}</h1><p className="kit-lead">{entry.description}</p>
        <nav className="kit-toc" aria-label="On this page">{["Examples","Usage","Accessibility"].map(title => <button key={title} onClick={() => document.getElementById(`kit-${title}`)?.scrollIntoView({behavior:"smooth"})}>{title}</button>)}</nav>
        <section id="kit-Examples"><h2>Examples</h2><p>Interact with the example or open View Code to see how to use it.</p><CodeExample entry={entry}/></section>
        <section id="kit-Usage"><h2>Usage</h2><p>{entry.description} Use clear labels and keep the surrounding context concise.</p><CodeExample entry={entry} alternate/></section>
        <section id="kit-Accessibility"><h2>Accessibility</h2><p>Provide meaningful labels, preserve keyboard access and make focus visible. Pair semantic colors with text or an accessible icon label.</p></section>
      </article>
    </main>}
    <footer className="kit-footer">Design Library · Local Prototyping Kit</footer>
  </div>;
}
