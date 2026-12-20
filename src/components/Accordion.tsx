import React from "react";
export const Accordion=({title,children}:{title:string;children:React.ReactNode})=><details className="ds-card"><summary style={{fontWeight:700,cursor:"pointer"}}>{title}</summary><div style={{marginTop:12}}>{children}</div></details>;
