import React from "react";
export const Badge=({tone="neutral",children}:{tone?:"neutral"|"success"|"warning"|"danger"|"info";children:React.ReactNode})=><span className={`ds-badge ${tone}`}>{children}</span>;
