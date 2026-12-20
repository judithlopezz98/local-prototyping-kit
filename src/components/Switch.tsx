import React from "react";
export const Switch=({checked,onChange,label}:{checked:boolean;onChange:(v:boolean)=>void;label:string})=><label style={{display:"flex",gap:8,alignItems:"center"}}><button role="switch" aria-checked={checked} className="ds-switch" onClick={()=>onChange(!checked)}/>{label}</label>;
