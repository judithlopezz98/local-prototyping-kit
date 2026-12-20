import React from "react";
export const Checkbox=({label,...p}:React.InputHTMLAttributes<HTMLInputElement>&{label:string})=><label style={{display:"flex",gap:8}}><input type="checkbox" {...p}/>{label}</label>;
