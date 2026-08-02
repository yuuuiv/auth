import { createContext, useContext, useEffect, useState } from "react"
type Theme="dark"|"light"
type Props={children:React.ReactNode;defaultTheme?:Theme;storageKey?:string}
type State={theme:Theme;setTheme:(theme:Theme)=>void}
const initialState:State={theme:"dark",setTheme:()=>null}
const Context=createContext<State>(initialState)
export function ThemeProvider({children,defaultTheme="light",storageKey="vite-ui-theme",...props}:Props){
 const [theme,setTheme]=useState<Theme>(()=>{const stored=localStorage.getItem(storageKey) as Theme|null;if(stored==="light"||stored==="dark")return stored;return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":defaultTheme})
 useEffect(()=>{const root=document.documentElement;root.classList.remove("light","dark");root.classList.add(theme);root.dataset.theme=theme},[theme])
 return <Context.Provider {...props} value={{theme,setTheme:(next)=>{localStorage.setItem(storageKey,next);setTheme(next)}}}>{children}</Context.Provider>
}
export const useTheme=()=>useContext(Context)
