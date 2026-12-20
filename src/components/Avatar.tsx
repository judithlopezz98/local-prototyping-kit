export const Avatar=({name}:{name:string})=><span className="ds-avatar" aria-label={name}>{name.split(" ").map(x=>x[0]).slice(0,2).join("")}</span>;
