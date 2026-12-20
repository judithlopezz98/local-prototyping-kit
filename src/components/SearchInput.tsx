import React from "react";
import {Input} from "./Input";
import {Icon} from "./Icon";
export const SearchInput=(p:React.InputHTMLAttributes<HTMLInputElement>)=><span className="ds-search"><Icon name="search" size={20}/><Input type="search" placeholder="Search…" {...p}/></span>;
