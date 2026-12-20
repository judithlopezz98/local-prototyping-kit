import React from "react";
export type ButtonProps=React.ButtonHTMLAttributes<HTMLButtonElement>&{variant?:"primary"|"secondary"|"danger"|"ghost"};
export const Button=({variant="primary",className="",...p}:ButtonProps)=><button className={`ds-btn ${variant} ${className}`} {...p}/>;
