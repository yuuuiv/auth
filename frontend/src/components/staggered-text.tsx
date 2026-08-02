type Props={children:string;className?:string}
export function StaggeredText({children,className=""}:Props){return <span className={`staggered-text ${className}`} aria-label={children}>{Array.from(children).map((char,i)=><span key={`${char}-${i}`} style={{animationDelay:`${i*30}ms`}} aria-hidden="true">{char===" "?"\u00a0":char}</span>)}</span>}
