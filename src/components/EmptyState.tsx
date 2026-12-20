import React from "react";
export const EmptyState=({title,description,action}:{title:string;description?:string;action?:React.ReactNode})=><div className="ds-card" style={{textAlign:"center"}}><h3>{title}</h3>{description&&<p>{description}</p>}{action}</div>;
