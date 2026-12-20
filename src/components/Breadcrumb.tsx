import {Fragment} from "react";
import {Icon} from "./Icon";
export const Breadcrumb=({items}:{items:string[]})=><nav aria-label="Breadcrumb" className="ds-inline-icon">{items.map((item,index)=><Fragment key={index}>{index>0&&<Icon name="chevron_right" size={18}/>}<span aria-current={index===items.length-1?"page":undefined}>{item}</span></Fragment>)}</nav>;
