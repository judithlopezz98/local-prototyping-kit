import React from "react";
import {Button} from "./Button";
import {Icon} from "./Icon";
export const Modal=({open,title,onClose,children}:{open:boolean;title:string;onClose:()=>void;children:React.ReactNode})=>open?<div className="ds-modal-backdrop"><div className="ds-modal" role="dialog" aria-modal="true" aria-label={title}><h2>{title}</h2>{children}<Button className="ds-inline-icon" onClick={onClose}><Icon name="close" size={18}/>Close</Button></div></div>:null;
