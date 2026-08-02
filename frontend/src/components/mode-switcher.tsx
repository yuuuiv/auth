import * as React from "react"
import {useTheme} from "@/components/theme-provider"
import {Button} from "@/components/ui/button"
function Sun(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>}
function Moon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M20.5 14.8A8.5 8.5 0 0 1 9.2 3.5 8.5 8.5 0 1 0 20.5 14.8Z"/></svg>}
export function ModeSwitcher(){const {setTheme,theme}=useTheme();const toggle=React.useCallback(()=>setTheme(theme==="dark"?"light":"dark"),[setTheme,theme]);return <Button variant="ghost" className="theme-toggle h-11 w-11 rounded-full px-0" aria-label={theme==="dark"?"切换到浅色模式":"切换到深色模式"} onClick={toggle}><span className={`theme-icon ${theme==="dark"?"is-active":""}`}><Sun/></span><span className={`theme-icon ${theme==="light"?"is-active":""}`}><Moon/></span><span className="sr-only">Toggle theme</span></Button>}
