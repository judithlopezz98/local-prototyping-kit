import React from "react";
export const Alert=({title,children}:{title:string;children?:React.ReactNode})=><div className="ds-alert" role="status"><strong>{title}</strong>{children&&<div>{children}</div>}</div>;
