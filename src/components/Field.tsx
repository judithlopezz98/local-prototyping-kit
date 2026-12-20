import React from "react";
export function Field({label, help, children}: {label: string; help?: string; children: React.ReactNode}) {
  const id = React.useId();
  let controlId = id;
  const controls = React.Children.map(children, child => {
    if (!React.isValidElement<{id?: string; "aria-describedby"?: string}>(child)) return child;
    if (typeof child.type === "string" && !["input", "select", "textarea"].includes(child.type)) return child;
    controlId = child.props.id || id;
    return React.cloneElement(child, {id: controlId, "aria-describedby": help ? `${id}-help` : undefined});
  });
  return <div><label className="ds-label" htmlFor={controlId}>{label}</label>{controls}{help&&<div id={`${id}-help`} className="ds-help">{help}</div>}</div>;
}
