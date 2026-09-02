import { createContext, useContext, useEffect, useState } from "react"
import { FullScreenLoader } from "@/components/loading-spinner"
import { UseApiClient } from "@/api"
import { toast } from "sonner"
import { UUTIX_APP_ID, UUTIX_COPY } from "@/components/uutix/copy"


type GlobalProviderState = {
    isLoading: boolean
    setIsLoading: (isLoading: boolean) => void
    appIdSession: string
    setAppIdSession: (appId: string) => void
    jwtSession: string
    setJwtSession: (jwt: string) => void
    settings: GlobalSettings
    /**
     * 当前会话是否是 UUTIX 协作调度台入口（/login?app_id=uutix）。
     * 由 appIdSession 派生，因此刷新 OAuth 回调页时也能从 sessionStorage 恢复。
     * 各组件请直接读这个布尔值，不要各自再解析一遍 URL。
     */
    isUutixApp: boolean
}

const initialState: GlobalProviderState = {
    isLoading: false,
    setIsLoading: () => null,
    appIdSession: "demo",
    setAppIdSession: () => null,
    jwtSession: "",
    setJwtSession: () => null,
    settings: {} as GlobalSettings,
    isUutixApp: false
}

type GlobalSettings = {
    fetched: boolean | undefined
    enabled_smtp: boolean | undefined
    enabled_github: boolean | undefined
    enabled_google: boolean | undefined
    enabled_ms: boolean | undefined
    enabled_web3: boolean | undefined
    cf_turnstile_site_key: string | undefined
    error?: string
}

const GlobalContext = createContext<GlobalProviderState>(initialState)

function initialAppId(): string {
    const queryAppId = new URLSearchParams(window.location.search).get("app_id")
    if (queryAppId) return queryAppId

    const continuesExistingLogin = /^\/(?:register|reset_pass|callback(?:\/|$))/.test(
        window.location.pathname,
    )
    return continuesExistingLogin
        ? sessionStorage.getItem("appIdSession") || "demo"
        : "demo"
}

export function GlobalProvider(
    { children }: { children: React.ReactNode }
) {
    const { apiFetch } = UseApiClient()
    const [isLoading, setIsLoading] = useState(false);
    const [appIdSession, setAppIdSession] = useState<string>(initialAppId)
    const [jwtSession, setJwtSession] = useState<string>(
        () => (sessionStorage.getItem("jwtSession")) || ""
    )
    const [settings, setSettings] = useState<GlobalSettings>({} as GlobalSettings)

    const isUutixApp = appIdSession.trim().toLowerCase() === UUTIX_APP_ID

    useEffect(() => {
        const appId = new URLSearchParams(window.location.search).get("app_id");
        if (appId) {
            sessionStorage.setItem("appIdSession", appId);
        } else if (window.location.pathname === "/" || window.location.pathname === "/login") {
            sessionStorage.removeItem("appIdSession");
        }
        const fetchSettings = async () => {
            try {
                const settings_res = await apiFetch<GlobalSettings>('/api/settings');
                setSettings(settings_res);
            } catch (err) {
                const message = (err as Error).message || "获取设置失败";
                toast.error(message);
                setSettings((prev) => ({
                    ...prev,
                    error: message,
                }))
            } finally {
                setSettings((prev) => ({
                    ...prev,
                    fetched: true,
                }))
            }
        };

        fetchSettings();
    }, []);

    // 把品牌切换同步到 document 上：标题给用户看，data-app 给 index.css
    // 里作用域化的 UUTIX 主题变量用。放在 <html> 上是为了让 sonner 这类
    // 挂到 body 的 portal 也能拿到同一套变量。
    useEffect(() => {
        const appIcon = document.querySelector<HTMLLinkElement>("#app-icon")

        if (isUutixApp) {
            document.documentElement.dataset.app = UUTIX_APP_ID
            document.title = UUTIX_COPY.documentTitle.base
            appIcon?.setAttribute("href", "/07_icon.png")
        } else {
            delete document.documentElement.dataset.app
            document.title = "Auth"
            appIcon?.setAttribute("href", "/favicon.ico")
        }
    }, [isUutixApp]);

    const value = {
        isLoading,
        setIsLoading,
        appIdSession,
        setAppIdSession: (appId: string) => {
            sessionStorage.setItem("appIdSession", appId)
            setAppIdSession(appId)
        },
        jwtSession,
        setJwtSession: (jwt: string) => {
            sessionStorage.setItem("jwtSession", jwt)
            setJwtSession(jwt)
        },
        settings,
        isUutixApp,
    }

    return (
        <GlobalContext.Provider value={value}>
            <FullScreenLoader isLoading={isLoading} />
            {settings.fetched ? children : <FullScreenLoader isLoading={true} />}
        </GlobalContext.Provider>
    )
}

export const useGlobal = () => {
    return useContext(GlobalContext);
};
