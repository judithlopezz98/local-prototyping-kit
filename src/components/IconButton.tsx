import React from "react";
export const IconButton=({className = "", ...p}:React.ButtonHTMLAttributes<HTMLButtonElement>&{"aria-label":string})=><button type="button" className={`ds-btn secondary ds-icon-button ${className}`} style={{padding:8}} {...p}/>;
