import {StatusDot} from "./StatusDot";
export const PipelineStage=({name,status,duration}:{name:string;status:"success"|"warning"|"danger"|"neutral";duration?:string})=><div className="ds-stage"><StatusDot status={status}/><strong>{name}</strong>{duration&&<span>{duration}</span>}</div>;
