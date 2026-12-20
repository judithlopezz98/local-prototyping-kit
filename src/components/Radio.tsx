import React from "react";
export const Radio=({label,...p}:React.InputHTMLAttributes<HTMLInputElement>&{label:string})=><label style={{display:"flex",gap:8}}><input type="radio" {...p}/>{label}</label>;
