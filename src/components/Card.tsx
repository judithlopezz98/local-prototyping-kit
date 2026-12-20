import React from "react";
export const Card=({title,children}:{title?:string;children:React.ReactNode})=><section className="ds-card">{title&&<h3 style={{marginTop:0}}>{title}</h3>}{children}</section>;
