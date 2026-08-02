import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from "@/components/theme-provider"
createRoot(document.getElementById('root')!).render(<ThemeProvider storageKey="vite-ui-theme"><App /></ThemeProvider>)
