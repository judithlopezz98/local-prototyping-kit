import {Button} from "./Button";
import {Icon} from "./Icon";
export const Pagination=({page,total,onChange}:{page:number;total:number;onChange:(p:number)=>void})=><div className="ds-inline-icon" style={{gap:8}}><Button variant="secondary" className="ds-inline-icon" disabled={page<=1} onClick={()=>onChange(page-1)}><Icon name="chevron_left" size={20}/>Previous</Button><span>{page} / {total}</span><Button variant="secondary" className="ds-inline-icon" disabled={page>=total} onClick={()=>onChange(page+1)}>Next<Icon name="chevron_right" size={20}/></Button></div>;
