import React from "react";

/** Material Symbols Rounded ligature names, such as "settings" or "search". */
export type IconProps = Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> & {
  name: string;
  size?: number;
  label?: string;
};

export const Icon = ({name, size = 24, label, className = "", style, ...props}: IconProps) => (
  <span
    {...props}
    className={`material-symbols-rounded ds-icon ${className}`}
    style={{fontSize: size, ...style}}
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
  >{name}</span>
);
