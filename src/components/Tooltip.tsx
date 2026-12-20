import React from "react";
export function Tooltip({label, children}: {label: string; children: React.ReactNode}) {
  const id = React.useId();
  return <span className="ds-tooltip" tabIndex={0} aria-describedby={id}>{children}<span id={id} role="tooltip">{label}</span></span>;
}
